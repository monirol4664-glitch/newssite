
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Article } from "./types";
import { slugify } from "@/lib/utils";
import { format } from "date-fns";

const FormSchema = z.object({
  title: z.string(),
  author: z.string(),
  category: z.string(),
  imageUrl: z.string().url("Please enter a valid image URL.").or(z.literal("")),
  content: z.string(),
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

  const date = format(new Date(), "yyyy-MM-dd");

  const articleDataAsArray = [
    date,
    title,
    author,
    category,
    imageUrl,
    content,
  ];

  const submitUrl = process.env.SUBMIT_URL;
  if (!submitUrl) {
    console.error("SUBMIT_URL environment variable is not set.");
    return {
      message: "Server configuration error: The submission URL is not configured. Please check your environment variables.",
    };
  }

  try {
    const response = await fetch(submitUrl, {
      method: "POST",
      body: JSON.stringify(articleDataAsArray),
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Get the response text to analyze it.
    const responseText = await response.text();

    // First, check for a network/server error.
    if (!response.ok) {
      console.error("Submission failed with HTTP status:", response.status, responseText);
      return {
        message: `Submission failed due to a network error (status: ${response.status}). Please ensure the SUBMIT_URL is correct and the script is deployed.`,
      };
    }

    // Now, parse the text and check for an error reported by the script itself.
    const scriptResponse = JSON.parse(responseText);
    if (scriptResponse.result !== "success") {
      console.error("Google Apps Script Error:", scriptResponse.message);
      return {
        message: `Submission failed. The error from Google Sheets was: "${scriptResponse.message || 'Unknown error'}"`,
      };
    }

  } catch (error) {
    console.error("Error submitting article:", error);
    if (error instanceof Error) {
        return { message: `An unexpected error occurred: ${error.message}` };
    }
    return { message: "An unexpected error occurred. Please try again." };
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
