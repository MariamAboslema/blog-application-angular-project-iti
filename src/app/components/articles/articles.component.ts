import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-articles',
  standalone: false,
  templateUrl: './articles.component.html',
  styleUrl: './articles.component.css',
})
export class ArticlesComponent implements OnInit {
  posts: any[] = [];
  isLoading = false;
  errorMessage = '';
  currentUser: any;

  constructor(
    private postsService: PostsService,
    public authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getUser();
    this.loadPosts();
  }

  loadPosts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        this.posts = res.posts || res;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to load posts';
        this.isLoading = false;
      },
    });
  }

  isOwner(post: any): boolean {
    return this.currentUser?._id === post.author?._id;
  }

  editPost(id: string): void {
    this.router.navigate(['/editor', id]);
  }

  deletePost(id: string): void {
    if (!confirm('Are you sure you want to delete this post?')) return;
    this.postsService.deletePost(id).subscribe({
      next: () => this.loadPosts(),
      error: (err) => alert(err.error?.message || 'Failed to delete post'),
    });
  }
  prevImage(post: any): void {
  if (!post.currentImageIndex) post.currentImageIndex = 0;
  post.currentImageIndex = post.currentImageIndex === 0
    ? post.images.length - 1
    : post.currentImageIndex - 1;
}

nextImage(post: any): void {
  if (!post.currentImageIndex) post.currentImageIndex = 0;
  post.currentImageIndex = post.currentImageIndex === post.images.length - 1
    ? 0
    : post.currentImageIndex + 1;
}

goToImage(post: any, index: number): void {
  post.currentImageIndex = index;
}
}
