"use client";

import { useFormStatus } from "react-dom";
import { submitArticle } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useActionState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const initialState = { message: null, errors: {} };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? "Submitting..." : "Submit for Review"}
    </Button>
  );
}

export function ArticleForm() {
  const [state, dispatch] = useActionState(submitArticle, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.errors && Object.keys(state.errors).length > 0) {
        toast({
          title: "Submission Failed",
          description: state.message,
          variant: "destructive",
        });
      }
    }
    // Success is handled by redirect, but if we get a non-validation error message, show it
    if (state.message && (!state.errors || Object.keys(state.errors).length === 0)) {
       toast({
            title: "Error",
            description: state.message,
            variant: "destructive",
        });
    }

    if (!state.message && !state.errors) {
        // on successful redirect this state might not be reached, but good for reset on success without redirect
        formRef.current?.reset();
    }

  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Article Details</CardTitle>
        <CardDescription>
          Please provide all the necessary information for your article. Image URL is optional.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={dispatch} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" placeholder="Your article's title" required />
            {state.errors?.title && <p className="text-sm font-medium text-destructive">{state.errors.title[0]}</p>}
          </div>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="author">Author</Label>
              <Input id="author" name="author" placeholder="Your name" required />
              {state.errors?.author && <p className="text-sm font-medium text-destructive">{state.errors.author[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" name="category" placeholder="e.g., Technology, Politics" required />
              {state.errors?.category && <p className="text-sm font-medium text-destructive">{state.errors.category[0]}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL (Optional)</Label>
            <Input id="imageUrl" name="imageUrl" type="url" placeholder="https://example.com/image.jpg" />
             {state.errors?.imageUrl && <p className="text-sm font-medium text-destructive">{state.errors.imageUrl[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Write your article here..."
              className="min-h-[250px]"
              required
            />
            {state.errors?.content && <p className="text-sm font-medium text-destructive">{state.errors.content[0]}</p>}
          </div>

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
