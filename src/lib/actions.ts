"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Article } from "./types";
import { slugify } from "@/lib/utils";

const FormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters."),
  author: z.string().min(3, "Author name must be at least 3 characters."),
  category: z.string().min(2, "Category must be at least 2 characters."),
  imageUrl: z.string().url("Please enter a valid image URL.").or(z.literal("")).optional(),
  content: z.string().min(1, "Content cannot be empty."),
});

export type State = {
  errors?: {
    title?: string[];
    author?: string[];
    category?: string[];
    imageUrl?: string[];
    content?: string[];
  };
  message?: string | null;
};

export async function submitArticle(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    title: formData.get("title"),
    author: formData.get("author"),
    category: formData.get("category"),
    imageUrl: formData.get("imageUrl"),
    content: formData.get("content"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Failed to submit article. Please check the fields.",
    };
  }

  const { title, author, category, content } = validatedFields.data;
  let imageUrl = validatedFields.data.imageUrl;

  if (!imageUrl) {
    imageUrl = `https://picsum.photos/seed/${slugify(title)}/1200/800`;
  }

  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const articleData = {
    Date: date,
    Title: title,
    Author: author,
    Category: category,
    Image_URL: imageUrl,
    Content: content,
  };

  const submitUrl = process.env.SUBMIT_URL;
  if (!submitUrl) {
    console.error("SUBMIT_URL environment variable is not set.");
    return {
      message: "Server configuration error: Unable to submit article.",
    };
  }

  try {
    const response = await fetch(submitUrl, {
      method: "POST",
      body: JSON.stringify(articleData),
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    // App Scripts often redirect on success. We can't follow that in a fetch from a server action.
    // Instead we check the response.
    if (response.ok || response.status === 302) {
       // All good
    } else {
      const errorBody = await response.text();
      console.error("Submission failed response:", errorBody);
      throw new Error(`Submission failed with status: ${response.status}`);
    }

  } catch (error) {
    console.error("Error submitting article:", error);
    return {
      message: "An unexpected error occurred. Please try again later.",
    };
  }
  
  revalidatePath("/");
  redirect("/");
}


export async function fetchArticles(): Promise<Article[]> {
  const fetchUrl = process.env.FETCH_URL;
  if (!fetchUrl) {
    console.error("FETCH_URL environment variable is not set.");
    return [];
  }

  try {
    const response = await fetch(fetchUrl, {
      next: { revalidate: 60 }, // Revalidate every minute
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch articles with status: ${response.status}`);
    }

    const data = await response.json();
    
    const articles = data.data || data;

    if (!Array.isArray(articles)) {
        console.error("Fetched data is not an array:", articles);
        throw new Error("Fetched data is not in the expected format.");
    }
    
    // Add basic validation for each article object
    return articles.filter(article => 
      article.Date && article.Title && article.Author && article.Category && article.Image_URL && article.Content
    );

  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
}
