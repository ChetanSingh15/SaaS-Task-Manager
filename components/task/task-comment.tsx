"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useWorkspaceId } from "@/hooks/use-workspace-id";
import { useProjectId } from "@/hooks/use-project-id";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { CommentList } from "../project/comment-list";
import { toast } from "sonner";
import { CommentProps } from "../project/comment-list";
import { postComment } from "@/app/actions/project";

interface TaskCommentsProps {
  comments: CommentProps[];
}

export const TaskComment = ({ comments }: TaskCommentsProps) => {
  const workspaceId = useWorkspaceId();
  const projectId = useProjectId();
  const router = useRouter();

  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      await postComment(workspaceId! as string, projectId, newComment);

      toast.success("Comment posted");
      setNewComment("");
      router.refresh();
    } catch (error) {
      console.log(error);
      toast.error("Could not post your comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project comments</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Textarea
            placeholder="Add a comment..."
            className="min-h-[100px]"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          ></Textarea>

          <Button
            disabled={isSubmitting || !newComment.trim()}
            onClick={handleSubmit}
          >
            {isSubmitting ? "Posting…" : "Post comment"}
          </Button>
        </div>

        <CommentList comments={comments} />
      </CardContent>
    </Card>
  );
};
