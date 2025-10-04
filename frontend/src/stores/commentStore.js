import axios from "axios";
import { defineStore } from "pinia";

export const useCommentStore = defineStore("commentStore", {
  state: () => ({
    comments: [],
    commentsForBook: [],
    commentsByUser: []
  }),
  actions: {
    async fetchComments() {
      try {
        const response = await axios.get('http://localhost:3000/api/v1/comments');
        console.log('comment storedayız : ', response);
        this.comments = response.data.comments;
        console.log('response data 2.kısım : ', this.comments);
      } catch (error) {
        console.error("Error getting comment:", error);
        throw error.response.data;
      }
    },
    async addNewComment(newComment) {
      try {
        await axios.post(
          "http://localhost:3000/api/v1/comments",
          newComment
        );

        await this.fetchComments();
      } catch (error) {
        console.error("Error adding comment:", error);
        throw error.response.data;
      }
    },
    async fetchCommentsForBook(bookId) {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/v1/comments/book/${bookId}`
        );
 
        this.commentsForBook = response.data.comments;
      } catch (error) {}
    },
    async fetchCommentsByUser(userId) {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/v1/comments/user/${userId}`
        );
 
        this.commentsByUser = response.data.comments;
      } catch (error) {}
    },
    async upvoteComment(commentId) {
      try {
        const response = await axios.post(`http://localhost:3000/api/v1/comments/${commentId}/upvote`);

        const updatedComment = response.data.comment;
        const commentIndex = this.comments.findIndex(comment => comment._id === updatedComment._id);

        if (commentIndex !== -1) {
          this.comments[commentIndex] = updatedComment;
        }
      } catch (error) {
        
      }
    },
    async downvoteComment(commentId) {
      try {
        const response = await axios.post(`http://localhost:3000/api/v1/comments/${commentId}/downvote`);

        const updatedComment = response.data.comment;
        const commentIndex = this.comments.findIndex(comment => comment._id === updatedComment._id);

        if (commentIndex !== -1) {
          this.comments[commentIndex] = updatedComment;
        }
      } catch (error) {
        
      }
    }
  },
});
