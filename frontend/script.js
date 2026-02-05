const API_URL = 'http://localhost:3000';

const authSection = document.getElementById('authSection');
const blogSection = document.getElementById('blogSection');
const createPostSection = document.getElementById('createPostSection');
const blogPostsContainer = document.getElementById('blogPosts');
const homeLink = document.getElementById('homeLink');
const loginLink = document.getElementById('loginLink');
const registerLink = document.getElementById('registerLink');
const logoutLink = document.getElementById('logoutLink');
const createPostLink = document.getElementById('createPostLink');
const myPostsLink = document.getElementById('myPostsLink');
const searchByIdLink = document.getElementById('searchByIdLink');
const myPostsSection = document.getElementById('myPostsSection');
const searchByIdSection = document.getElementById('searchByIdSection');
const myPostsContainer = document.getElementById('myPostsContainer');
const singlePostResult = document.getElementById('singlePostResult');

let currentUser = null;
let validationErrors = {};

document.addEventListener('DOMContentLoaded', () => {
    loadBlogPosts();
    checkAuthStatus();
    setupEventListeners();
});

function setupEventListeners() {
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        showBlogSection();
    });

    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });

    registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });

    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    createPostLink.addEventListener('click', (e) => {
        e.preventDefault();
        showCreatePostSection();
    });

    myPostsLink.addEventListener('click', (e) => {
        e.preventDefault();
        showMyPosts();
    });

    searchByIdLink.addEventListener('click', (e) => {
        e.preventDefault();
        showSearchById();
    });

    document.getElementById('createPostForm')?.addEventListener('submit', createPost);
    document.getElementById('searchByIdForm')?.addEventListener('submit', searchPostById);
    document.getElementById('refreshPosts')?.addEventListener('click', loadBlogPosts);
    document.getElementById('refreshMyPosts')?.addEventListener('click', loadMyPosts);
}

function showBlogSection() {
    authSection.innerHTML = '';
    blogSection.style.display = 'block';
    createPostSection.style.display = 'none';
    myPostsSection.style.display = 'none';
    searchByIdSection.style.display = 'none';
    clearValidationErrors();
    loadBlogPosts();
}

function showLoginForm() {
    authSection.innerHTML = `
        <h2><i class="fas fa-sign-in-alt"></i> LOGIN</h2>
        <form id="loginForm" class="cyber-form">
            <div class="input-group">
                <input type="email" id="loginEmail" placeholder="EMAIL" required class="cyber-input">
                <div class="error-message" id="loginEmailError"></div>
            </div>
            <div class="input-group">
                <input type="password" id="loginPassword" placeholder="PASSWORD" required class="cyber-input">
                <div class="error-message" id="loginPasswordError"></div>
            </div>
            <button type="submit" class="cyber-button"><i class="fas fa-key"></i> LOGIN</button>
        </form>
        <div class="auth-links">
            <p>Don't have an account? <a href="#" id="showRegister">Register here</a></p>
        </div>
    `;
    blogSection.style.display = 'none';
    createPostSection.style.display = 'none';
    myPostsSection.style.display = 'none';
    searchByIdSection.style.display = 'none';
    clearValidationErrors();

    document.getElementById('loginForm').addEventListener('submit', login);
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        showRegisterForm();
    });
}

function showRegisterForm() {
    authSection.innerHTML = `
        <h2><i class="fas fa-user-plus"></i> REGISTER</h2>
        <form id="registerForm" class="cyber-form">
            <div class="input-group">
                <input type="text" id="registerUsername" placeholder="USERNAME" required class="cyber-input">
                <div class="error-message" id="registerUsernameError"></div>
            </div>
            <div class="input-group">
                <input type="email" id="registerEmail" placeholder="EMAIL" required class="cyber-input">
                <div class="error-message" id="registerEmailError"></div>
            </div>
            <div class="input-group">
                <input type="password" id="registerPassword" placeholder="PASSWORD" required class="cyber-input">
                <div class="error-message" id="registerPasswordError"></div>
            </div>
            <button type="submit" class="cyber-button"><i class="fas fa-user-plus"></i> REGISTER</button>
        </form>
        <div class="auth-links">
            <p>Already have an account? <a href="#" id="showLogin">Login here</a></p>
        </div>
    `;
    blogSection.style.display = 'none';
    createPostSection.style.display = 'none';
    myPostsSection.style.display = 'none';
    searchByIdSection.style.display = 'none';
    clearValidationErrors();

    document.getElementById('registerForm').addEventListener('submit', register);
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });
}

function showCreatePostSection() {
    authSection.innerHTML = '';
    blogSection.style.display = 'none';
    createPostSection.style.display = 'block';
    myPostsSection.style.display = 'none';
    searchByIdSection.style.display = 'none';
    clearValidationErrors();
}

function showMyPosts() {
    authSection.innerHTML = '';
    blogSection.style.display = 'none';
    createPostSection.style.display = 'none';
    myPostsSection.style.display = 'block';
    searchByIdSection.style.display = 'none';
    clearValidationErrors();
    loadMyPosts();
}

function showSearchById() {
    authSection.innerHTML = '';
    blogSection.style.display = 'none';
    createPostSection.style.display = 'none';
    myPostsSection.style.display = 'none';
    searchByIdSection.style.display = 'block';
    clearValidationErrors();
    singlePostResult.innerHTML = '';
}

async function loadBlogPosts() {
    try {
        const response = await fetch(`${API_URL}/blogs`);
        const data = await response.json();

        if (data.blogPosts) {
            renderBlogPosts(data.blogPosts);
        }
    } catch (error) {
        console.error('Error loading blog posts:', error);
        showNotification('Failed to load posts', 'error');
    }
}

async function loadMyPosts() {
    if (!currentUser) {
        showNotification('Please login to view your posts', 'error');
        showLoginForm();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/blogs`);
        const data = await response.json();

        if (data.blogPosts) {
            const myPosts = data.blogPosts.filter(post => post.author === currentUser.id);
            renderMyPosts(myPosts);
        }
    } catch (error) {
        console.error('Error loading my posts:', error);
        showNotification('Failed to load your posts', 'error');
    }
}

async function searchPostById(e) {
    e.preventDefault();
    clearValidationErrors();
    
    const postId = document.getElementById('postIdInput').value.trim();
    
    if (!postId) {
        showFieldError('postIdInput', 'Post ID is required');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/blogs/${postId}`);
        const data = await response.json();

        if (response.ok) {
            renderSinglePost(data.blogPost);
        } else {
            showNotification(data.error || 'Post not found', 'error');
        }
    } catch (error) {
        console.error('Error searching post:', error);
        showNotification('Failed to search post', 'error');
    }
}

function renderBlogPosts(posts) {
    blogPostsContainer.innerHTML = posts.map(post => `
        <div class="post-card">
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
            <div class="post-meta">
                <p><i class="fas fa-user"></i> Author ID: ${post.author}</p>
                <p><i class="fas fa-calendar"></i> ${new Date(post.createdAt).toLocaleDateString()}</p>
                ${currentUser && (currentUser.id === post.author || currentUser.role === 'admin') ? `
                    <div class="post-actions">
                        <button class="cyber-button-small" onclick="viewPostDetail('${post.id}')">View</button>
                        <button class="cyber-button-small" onclick="editPost('${post.id}')">Edit</button>
                        <button class="cyber-button-small" onclick="deletePost('${post.id}')">Delete</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function renderMyPosts(posts) {
    if (posts.length === 0) {
        myPostsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file-alt"></i>
                <h3>No posts yet</h3>
                <p>You haven't created any posts yet.</p>
                <button class="cyber-button" onclick="showCreatePostSection()">Create Your First Post</button>
            </div>
        `;
        return;
    }

    myPostsContainer.innerHTML = posts.map(post => `
        <div class="post-card">
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
            <div class="post-meta">
                <p><i class="fas fa-calendar"></i> ${new Date(post.createdAt).toLocaleDateString()}</p>
                <p><i class="fas fa-hashtag"></i> ID: ${post.id}</p>
                <div class="post-actions">
                    <button class="cyber-button-small" onclick="viewPostDetail('${post.id}')">View</button>
                    <button class="cyber-button-small" onclick="editPost('${post.id}')">Edit</button>
                    <button class="cyber-button-small" onclick="deletePost('${post.id}')">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderSinglePost(post) {
    singlePostResult.innerHTML = `
        <div class="post-card">
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
            <div class="post-meta">
                <p><i class="fas fa-user"></i> Author ID: ${post.author}</p>
                <p><i class="fas fa-calendar"></i> Created: ${new Date(post.createdAt).toLocaleDateString()}</p>
                <p><i class="fas fa-clock"></i> Updated: ${new Date(post.updatedAt).toLocaleDateString()}</p>
                <p><i class="fas fa-hashtag"></i> Post ID: ${post.id}</p>
                ${currentUser && (currentUser.id === post.author || currentUser.role === 'admin') ? `
                    <div class="post-actions">
                        <button class="cyber-button-small" onclick="editPost('${post.id}')">Edit</button>
                        <button class="cyber-button-small" onclick="deletePost('${post.id}')">Delete</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

async function viewPostDetail(postId) {
    try {
        const response = await fetch(`${API_URL}/blogs/${postId}`);
        const data = await response.json();

        if (response.ok) {
            showSearchById();
            document.getElementById('postIdInput').value = postId;
            renderSinglePost(data.blogPost);
        }
    } catch (error) {
        console.error('Error viewing post:', error);
        showNotification('Failed to load post details', 'error');
    }
}

function showValidationErrors(formId, errors) {
    clearValidationErrors();
    
    if (errors.length > 0) {
        const errorHtml = `
            <div class="validation-summary">
                <h3><i class="fas fa-exclamation-triangle"></i> Validation Errors</h3>
                <ul>
                    ${errors.map(error => `<li>${error.msg || error}</li>`).join('')}
                </ul>
            </div>
        `;
        document.querySelector(`#${formId}`).insertAdjacentHTML('afterbegin', errorHtml);
    }
}

function showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}Error`);
    
    if (input) {
        input.classList.add('error');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearValidationErrors() {
    const validationSummary = document.querySelector('.validation-summary');
    if (validationSummary) {
        validationSummary.remove();
    }
    
    document.querySelectorAll('.cyber-input.error, .cyber-textarea.error').forEach(el => {
        el.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message.show').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });
}

async function login(e) {
    e.preventDefault();
    clearValidationErrors();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
            credentials: 'include'
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data.user;
            updateAuthUI();
            showBlogSection();
            showNotification('Login successful!', 'success');
        } else {
            if (data.errors && Array.isArray(data.errors)) {
                showValidationErrors('loginForm', data.errors);
            } else {
                showFieldError('loginEmail', data.error || 'Invalid credentials');
                showFieldError('loginPassword', data.error || 'Invalid credentials');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

async function register(e) {
    e.preventDefault();
    clearValidationErrors();
    
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Registration successful! Please login.', 'success');
            showLoginForm();
        } else {
            if (data.errors && Array.isArray(data.errors)) {
                showValidationErrors('registerForm', data.errors);
            } else {
                showNotification(data.error || 'Registration failed', 'error');
            }
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Registration failed', 'error');
    }
}

async function logout() {
    try {
        const response = await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok) {
            currentUser = null;
            updateAuthUI();
            showBlogSection();
            showNotification('Logged out successfully', 'success');
        }
    } catch (error) {
        console.error('Logout error:', error);
        showNotification('Logout failed', 'error');
    }
}

async function createPost(e) {
    e.preventDefault();
    clearValidationErrors();
    
    const title = document.getElementById('postTitle').value;
    const body = document.getElementById('postBody').value;

    try {
        const response = await fetch(`${API_URL}/blogs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, body }),
            credentials: 'include'
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Post created successfully!', 'success');
            document.getElementById('createPostForm').reset();
            showBlogSection();
        } else {
            if (data.errors && Array.isArray(data.errors)) {
                showValidationErrors('createPostForm', data.errors);
            } else {
                showNotification(data.error || 'Failed to create post', 'error');
            }
        }
    } catch (error) {
        console.error('Create post error:', error);
        showNotification('Failed to create post', 'error');
    }
}

async function editPost(postId) {
    try {
        const response = await fetch(`${API_URL}/blogs/${postId}`);
        const data = await response.json();

        if (response.ok) {
            const post = data.blogPost;
            showCreatePostSection();
            document.getElementById('postTitle').value = post.title;
            document.getElementById('postBody').value = post.body;
            
            const form = document.getElementById('createPostForm');
            form.dataset.editingId = postId;
            form.querySelector('button').innerHTML = '<i class="fas fa-save"></i> UPDATE POST';
            
            form.removeEventListener('submit', createPost);
            form.addEventListener('submit', updatePost);
        }
    } catch (error) {
        console.error('Error loading post for edit:', error);
        showNotification('Failed to load post for editing', 'error');
    }
}

async function updatePost(e) {
    e.preventDefault();
    clearValidationErrors();
    
    const postId = document.getElementById('createPostForm').dataset.editingId;
    const title = document.getElementById('postTitle').value;
    const body = document.getElementById('postBody').value;

    try {
        const response = await fetch(`${API_URL}/blogs/${postId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, body }),
            credentials: 'include'
        });

        const data = await response.json();

        if (response.ok) {
            showNotification('Post updated successfully!', 'success');
            document.getElementById('createPostForm').reset();
            delete document.getElementById('createPostForm').dataset.editingId;
            document.getElementById('createPostForm').querySelector('button').innerHTML = '<i class="fas fa-paper-plane"></i> PUBLISH';
            
            const form = document.getElementById('createPostForm');
            form.removeEventListener('submit', updatePost);
            form.addEventListener('submit', createPost);
            
            showBlogSection();
        } else {
            showNotification(data.error || 'Failed to update post', 'error');
        }
    } catch (error) {
        console.error('Update post error:', error);
        showNotification('Failed to update post', 'error');
    }
}

async function deletePost(postId) {
    try {
        const response = await fetch(`${API_URL}/blogs/${postId}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        if (response.ok) {
            showNotification('Post deleted successfully', 'success');
            loadBlogPosts();
            loadMyPosts();
        } else {
            const data = await response.json();
            showNotification(data.error || 'Failed to delete post', 'error');
        }
    } catch (error) {
        console.error('Delete post error:', error);
        showNotification('Failed to delete post', 'error');
    }
}

function updateAuthUI() {
    if (currentUser) {
        loginLink.style.display = 'none';
        registerLink.style.display = 'none';
        logoutLink.style.display = 'block';
        createPostLink.style.display = 'block';
        myPostsLink.style.display = 'block';
        searchByIdLink.style.display = 'block';
    } else {
        loginLink.style.display = 'block';
        registerLink.style.display = 'block';
        logoutLink.style.display = 'none';
        createPostLink.style.display = 'none';
        myPostsLink.style.display = 'none';
        searchByIdLink.style.display = 'none';
    }
}

async function checkAuthStatus() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            credentials: 'include'
        });

        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            updateAuthUI();
        }
    } catch (error) {
        console.error('Auth check error:', error);
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `cyber-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}