import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-editor',
  standalone: false,
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.css',
})
export class EditorComponent implements OnInit {
  editorForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  postId: string | null = null;
  selectedFiles: File[] = [];
  currentImages: string[] = [];

  constructor(
    private fb: FormBuilder,
    private postsService: PostsService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {
    this.editorForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id');

    if (this.postId) {
      this.postsService.getPostById(this.postId).subscribe({
        next: (res) => {
          const post = res.post || res;
          this.editorForm.patchValue({
            title: post.title,
            content: post.content
          });
          this.currentImages = post.images || [];
        },
        error: () => {
          this.errorMessage = 'Failed to load post data';
        }
      });
    }
  }

  onFileChange(event: any): void {
    this.selectedFiles = Array.from(event.target.files);
  }

  onSubmit(): void {
    if (this.editorForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    if (this.postId) {
      if (this.selectedFiles.length > 0) {
        const formData = new FormData();
        formData.append('title', this.editorForm.value.title);
        formData.append('content', this.editorForm.value.content);
        this.selectedFiles.forEach(file => formData.append('images', file));

        this.postsService.updatePostWithImages(this.postId, formData).subscribe({
          next: () => {
            this.toastr.success('Article updated successfully!', 'Success');
            setTimeout(() => this.router.navigate(['/articles']), 1500);
          },
          error: (err) => {
            this.errorMessage = err.error?.message || 'Failed to update post';
            this.isLoading = false;
          }
        });
      } else {
        this.postsService.updatePost(this.postId, this.editorForm.value).subscribe({
          next: () => {
            this.toastr.success('Article updated successfully!', 'Success');
            setTimeout(() => this.router.navigate(['/articles']), 1500);
          },
          error: (err) => {
            this.errorMessage = err.error?.message || 'Failed to update post';
            this.isLoading = false;
          }
        });
      }
    } else {
      const formData = new FormData();
      formData.append('title', this.editorForm.value.title);
      formData.append('content', this.editorForm.value.content);
      this.selectedFiles.forEach(file => formData.append('images', file));

      this.postsService.createPost(formData).subscribe({
        next: () => {
          this.toastr.success('Article Published successfully!', 'Success');
          setTimeout(() => this.router.navigate(['/articles']), 1500);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to create post';
          this.isLoading = false;
        }
      });
    }
  }
  
}
