<template>
  <div class="page-wrapper">
    <div class="profile-page">
      <div class="page-bg"></div>

      <div class="page-content">
        <div class="profile-header">
          <div class="header-decoration">
            <div class="decoration-circle circle-1"></div>
            <div class="decoration-circle circle-2"></div>
            <div class="decoration-circle circle-3"></div>
          </div>
          <h1 class="page-title">个人中心</h1>
          <p class="page-subtitle">管理你的账户信息和偏好设置</p>
        </div>

        <div class="profile-layout">
          <aside class="profile-sidebar">
            <div class="avatar-section">
              <div class="avatar-wrapper">
                <div class="avatar-bg"></div>
                <div class="avatar-ring"></div>
                <img
                  :src="user?.avatar_url || '/default-avatar.png'"
                  alt="avatar"
                  class="avatar-img"
                />
                <div class="avatar-upload-overlay" @click="triggerAvatarUpload">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path
                      d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                    ></path>
                    <circle cx="12" cy="13" r="4"></circle>
                  </svg>
                  <span>更换头像</span>
                </div>
                <input
                  type="file"
                  ref="avatarInputRef"
                  accept="image/jpeg,image/png"
                  @change="handleAvatarUpload"
                  style="display: none"
                />
              </div>
              <h2 class="username">{{ user?.username || user?.email }}</h2>
              <p class="user-email">{{ user?.email }}</p>
              <div class="role-badge" :class="user?.role">
                <span>{{ getRoleLabel(user?.role) }}</span>
              </div>
            </div>

            <nav class="sidebar-nav">
              <button class="nav-item is-active">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>个人信息</span>
              </button>
            </nav>

            <div class="sidebar-divider"></div>

            <div class="premium-banner">
              <div class="premium-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <div class="premium-content">
                <h5>升级到高级版</h5>
                <p>解锁更多高级功能和专属题库</p>
              </div>
              <button class="premium-btn">立即升级</button>
            </div>
          </aside>

          <main class="profile-main">
            <div class="info-card">
              <div class="card-header">
                <div class="header-left">
                  <div class="icon-wrapper">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div class="header-text">
                    <h3 class="card-title">基本信息</h3>
                    <p class="card-subtitle">查看和编辑你的个人资料</p>
                  </div>
                </div>
                <button class="edit-btn" @click="openEditDialog">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  <span>编辑</span>
                </button>
              </div>

              <div class="info-grid">
                <div class="info-item">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>用户名</label>
                    <span>{{ user?.username || "未设置" }}</span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                      ></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>邮箱</label>
                    <span>{{ user?.email }}</span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>角色</label>
                    <span class="role-tag" :class="user?.role">{{ getRoleLabel(user?.role) }}</span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M22 11.08V12a10 10 0 1 1-20 0v-.92a10 10 0 0 1 20 0z"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>账户状态</label>
                    <span
                      class="status-tag"
                      :class="{ verified: user?.is_verified, unverified: !user?.is_verified }"
                    >
                      {{ user?.is_verified ? "已验证" : "未验证" }}
                    </span>
                  </div>
                </div>
                <div class="info-item">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>注册时间</label>
                    <span>{{ formatDate(user?.created_at) }}</span>
                  </div>
                </div>
                <div class="info-item full-width">
                  <div class="item-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      ></path>
                    </svg>
                  </div>
                  <div class="item-content">
                    <label>个人简介</label>
                    <p class="bio-text">{{ user?.bio || "暂无简介" }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="logout-section">
              <button class="logout-btn secondary" @click="goToHome">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>返回首页</span>
              </button>
              <button class="logout-btn" @click="handleLogout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <span>退出登录</span>
              </button>
            </div>
          </main>
        </div>
      </div>

      <el-dialog
        v-model="editDialogVisible"
        width="600px"
        :close-on-click-modal="false"
        class="edit-dialog"
        :show-close="false"
      >
        <template #header>
          <div class="dialog-header">
            <div class="header-bg"></div>
            <div class="header-content">
              <div class="header-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </div>
              <div class="header-text">
                <h3 class="dialog-title">编辑资料</h3>
                <p class="dialog-subtitle">管理你的个人信息和账户设置</p>
              </div>
              <button class="close-btn" @click="editDialogVisible = false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </template>

        <el-tabs v-model="activeTab" class="edit-tabs">
          <el-tab-pane label="基本信息" name="profile">
            <div class="tab-content">
              <div class="form-section">
                <div class="section-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>个人资料</span>
                </div>
                <el-form :model="editForm" label-position="top">
                  <el-form-item label="用户名">
                    <el-input
                      v-model="editForm.username"
                      placeholder="请输入用户名"
                      size="large"
                      clearable
                    >
                      <template #prefix>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </template>
                    </el-input>
                  </el-form-item>
                  <el-form-item label="个人简介">
                    <el-input
                      v-model="editForm.bio"
                      type="textarea"
                      :rows="4"
                      placeholder="请输入个人简介"
                      maxlength="200"
                      show-word-limit
                    />
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </el-tab-pane>

          <el-tab-pane label="安全设置" name="security">
            <div class="tab-content">
              <div class="form-section">
                <div class="section-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path
                      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51-1z"
                    ></path>
                  </svg>
                  <span>安全设置</span>
                </div>
                <div class="action-list">
                  <button class="action-item" @click="openPasswordDialog">
                    <div class="action-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                    </div>
                    <div class="action-info">
                      <span class="action-name">修改密码</span>
                      <span class="action-desc">更新你的登录密码</span>
                    </div>
                    <svg
                      class="action-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                  <button class="action-item" @click="openEmailDialog">
                    <div class="action-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8 4-8 11 8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </div>
                    <div class="action-info">
                      <span class="action-name">绑定邮箱</span>
                      <span class="action-desc">添加备用邮箱地址</span>
                    </div>
                    <svg
                      class="action-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                  <button class="action-item">
                    <div class="action-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div class="action-info">
                      <span class="action-name">账户安全</span>
                      <span class="action-desc">查看并管理账户安全状态</span>
                    </div>
                    <svg
                      class="action-arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="通知设置" name="notifications">
            <div class="tab-content">
              <div class="form-section">
                <div class="section-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span>通知设置</span>
                </div>
                <div class="notification-settings">
                  <div class="notification-item">
                    <div class="notification-info">
                      <h4>面试通知</h4>
                      <p>接收面试安排、提醒和结果通知</p>
                    </div>
                    <el-switch v-model="notificationSettings.interview" size="large" />
                  </div>
                  <div class="notification-item">
                    <div class="notification-info">
                      <h4>练习提醒</h4>
                      <p>接收练习计划和进度提醒</p>
                    </div>
                    <el-switch v-model="notificationSettings.practice" size="large" />
                  </div>
                  <div class="notification-item">
                    <div class="notification-info">
                      <h4>系统通知</h4>
                      <p>接收系统更新和重要通知</p>
                    </div>
                    <el-switch v-model="notificationSettings.system" size="large" />
                  </div>
                  <div class="notification-item">
                    <div class="notification-info">
                      <h4>邮件通知</h4>
                      <p>通过邮件接收重要通知</p>
                    </div>
                    <el-switch v-model="notificationSettings.email" size="large" />
                  </div>
                </div>
                <div class="notification-actions">
                  <el-button type="primary" @click="saveNotifications">保存设置</el-button>
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>

        <template #footer>
          <div class="dialog-footer">
            <el-button size="large" @click="editDialogVisible = false">取消</el-button>
            <el-button
              type="primary"
              size="large"
              @click="saveProfile"
              :loading="saving"
              :disabled="activeTab !== 'profile'"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>保存更改</span>
            </el-button>
          </div>
        </template>
      </el-dialog>

      <el-dialog
        v-model="passwordDialogVisible"
        width="500px"
        :close-on-click-modal="false"
        class="password-dialog"
        :show-close="false"
      >
        <template #header>
          <div class="dialog-header">
            <div class="header-bg"></div>
            <div class="header-content">
              <div class="header-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <div class="header-text">
                <h3 class="dialog-title">修改密码</h3>
                <p class="dialog-subtitle">请输入当前密码和新密码</p>
              </div>
              <button class="close-btn" @click="passwordDialogVisible = false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>
        </template>

        <div class="password-form">
          <el-form :model="passwordForm" label-position="top">
            <el-form-item label="当前密码">
              <el-input
                v-model="passwordForm.currentPassword"
                type="password"
                placeholder="请输入当前密码"
                size="large"
                show-password
              >
                <template #prefix>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item label="新密码">
              <el-input
                v-model="passwordForm.newPassword"
                type="password"
                placeholder="请输入新密码"
                size="large"
                show-password
              >
                <template #prefix>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </template>
              </el-input>
            </el-form-item>
            <el-form-item label="确认新密码">
              <el-input
                v-model="passwordForm.confirmPassword"
                type="password"
                placeholder="请再次输入新密码"
                size="large"
                show-password
              >
                <template #prefix>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </template>
              </el-input>
            </el-form-item>
          </el-form>
        </div>

        <template #footer>
          <div class="dialog-footer">
            <el-button size="large" @click="passwordDialogVisible = false">取消</el-button>
            <el-button
              type="primary"
              size="large"
              @click="savePassword"
              :loading="passwordSaving"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>保存更改</span>
            </el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 绑定邮箱对话框 -->
      <el-dialog
        v-model="emailDialogVisible"
        title="绑定邮箱"
        width="500px"
        class="password-dialog"
      >
        <div class="password-form">
          <el-form>
            <el-form-item label="邮箱地址">
              <el-input
                v-model="emailForm.email"
                placeholder="请输入邮箱地址"
                type="email"
                prefix-icon="el-icon-message"
              />
            </el-form-item>
            <el-form-item label="验证码">
              <el-input
                v-model="emailForm.verificationCode"
                placeholder="请输入验证码"
                prefix-icon="el-icon-s-marketing"
              >
                <template #append>
                  <el-button type="primary">获取验证码</el-button>
                </template>
              </el-input>
            </el-form-item>
          </el-form>
        </div>

        <template #footer>
          <div class="dialog-footer">
            <el-button size="large" @click="emailDialogVisible = false">取消</el-button>
            <el-button
              type="primary"
              size="large"
              @click="saveEmail"
              :loading="emailSaving"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>保存更改</span>
            </el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/api";
import { api } from "@/utils/user";
import { ElMessage } from "element-plus";
import gsap from "gsap";

interface UserInfo {
  id: number;
  email: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

const userStore = useUserStore();
const router = useRouter();
const user = computed(() => userStore.user);

const editDialogVisible = ref(false);
const passwordDialogVisible = ref(false);
const saving = ref(false);
const passwordSaving = ref(false);
const avatarInputRef = ref<HTMLInputElement>();
const activeTab = ref("profile");

const editForm = ref({
  username: "",
  bio: "",
});

const passwordForm = ref({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const emailDialogVisible = ref(false);
const emailSaving = ref(false);
const emailForm = ref({
  email: "",
  verificationCode: "",
});

const notificationSettings = ref({
  interview: true,
  practice: true,
  system: true,
  email: true,
});

const getRoleLabel = (role?: string) => {
  const roleMap: Record<string, string> = {
    candidate: "求职者",
    interviewer: "面试官",
    admin: "管理员",
  };
  return roleMap[role || "求职者" || "面试官" || "管理员"];
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "未知";
  return new Date(dateStr).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const openEditDialog = () => {
  if (user.value) {
    editForm.value = {
      username: user.value.username || "",
      bio: user.value.bio || "",
    };
    editDialogVisible.value = true;
  }
};

const openPasswordDialog = () => {
  passwordForm.value = {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  };
  passwordDialogVisible.value = true;
};

const navigateTo = (path: string) => {
  router.push(path);
};

const saveProfile = async () => {
  try {
    saving.value = true;
    const res = await api.put("/users/me", {
      username: editForm.value.username || null,
      bio: editForm.value.bio || null,
    });

    if (res.data) {
      userStore.updateUser(res.data);
      ElMessage.success("资料更新成功");
      editDialogVisible.value = false;
    }
  } catch (error) {
    console.error("更新资料失败:", error);
    ElMessage.error("更新资料失败，请重试");
  } finally {
    saving.value = false;
  }
};

const triggerAvatarUpload = () => {
  avatarInputRef.value?.click();
};

const handleAvatarUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;
  if (file.type !== "image/jpeg" && file.type !== "image/png") {
    ElMessage.error("只支持 JPEG 或 PNG 格式的图片");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    ElMessage.error("图片大小不能超过 5MB");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await api.post("/users/me/avatar", formData);
    if (res.data) {
      userStore.updateUser(res.data);
      ElMessage.success("头像上传成功");
    }
  } catch (error) {
    console.error("上传头像失败:", error);
    ElMessage.error("上传头像失败，请重试");
  } finally {
    if (target) {
      target.value = "";
    }
  }
};

const handleLogout = () => {
  userStore.logout();
  router.push("/login");
};

const goToHome = () => {
  router.push("/");
};

const fetchUserInfo = async () => {
  try {
    const res = await api.get("/users/me");
    if (res.data) {
      userStore.updateUser(res.data);
    }
  } catch (error) {
    console.error("获取用户信息失败:", error);
  }
};

const savePassword = async () => {
  try {
    if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
      ElMessage.error("两次输入的新密码不一致");
      return;
    }
    
    passwordSaving.value = true;
    const res = await api.post("/users/reset_password", {
      current_password: passwordForm.value.currentPassword,
      new_password: passwordForm.value.newPassword,
    });

    if (res.data) {
      ElMessage.success("密码修改成功");
      passwordDialogVisible.value = false;
    }
  } catch (error) {
    console.error("修改密码失败:", error);
    ElMessage.error("修改密码失败，请重试");
  } finally {
    passwordSaving.value = false;
  }
};

const openEmailDialog = () => {
  emailForm.value = {
    email: "",
    verificationCode: ""
  };
  emailDialogVisible.value = true;
};

const saveEmail = async () => {
  try {
    if (!emailForm.value.email) {
      ElMessage.error("请输入邮箱地址");
      return;
    }
    if (!emailForm.value.verificationCode) {
      ElMessage.error("请输入验证码");
      return;
    }
    emailSaving.value = true;
    const res = await api.post("/users/bind_email", {
      email: emailForm.value.email,
      verification_code: emailForm.value.verificationCode,
    });
    if (res.data) {
      ElMessage.success("邮箱绑定成功");
      emailDialogVisible.value = false;
      // 重新获取用户信息
      fetchUserInfo();
    }
  } catch (error) {
    console.error("绑定邮箱失败:", error);
    ElMessage.error("绑定邮箱失败，请重试");
  } finally {
    emailSaving.value = false;
  }
};

const saveNotifications = async () => {
  try {
    const res = await api.post("/users/notification_settings", {
      settings: notificationSettings.value
    });
    if (res.data) {
      ElMessage.success("通知设置保存成功");
    }
  } catch (error) {
    console.error("保存通知设置失败:", error);
    ElMessage.error("保存通知设置失败，请重试");
  }
};

onMounted(() => {
  gsap.from(".profile-sidebar", {
    x: -30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });

  gsap.from(".profile-main", {
    x: 30,
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    ease: "power3.out",
  });
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.profile-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fafbfc 0%, #f0f2f5 100%);
  position: relative;
  overflow: hidden;
}

.page-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(0, 0, 0, 0.04) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(0, 0, 0, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

.page-content {
  position: relative;
  z-index: 10;
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 32px;
}

.profile-header {
  text-align: center;
  margin-bottom: 56px;
  position: relative;
}

.header-decoration {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  height: 280px;
  pointer-events: none;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.03);
  animation: float 8s ease-in-out infinite;
}

.circle-1 {
  width: 160px;
  height: 160px;
  top: 0;
  left: 30px;
  animation-delay: 0s;
}

.circle-2 {
  width: 100px;
  height: 100px;
  top: 80px;
  right: 40px;
  animation-delay: 2s;
}

.circle-3 {
  width: 60px;
  height: 60px;
  top: 140px;
  left: 100px;
  animation-delay: 4s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.page-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.profile-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 40px;
}

.profile-sidebar {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 32px 24px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  height: fit-content;
}

.avatar-section {
  text-align: center;
  margin-bottom: 36px;
}

.avatar-wrapper {
  position: relative;
  width: 140px;
  height: 140px;
  margin: 0 auto 24px;
}

.avatar-bg {
  position: absolute;
  inset: -12px;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.02) 100%);
  border-radius: 50%;
  animation: pulse 4s ease-in-out infinite;
}

.avatar-ring {
  position: absolute;
  inset: -4px;
  border: 2px solid rgba(0, 0, 0, 0.08);
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.avatar-img {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.avatar-upload-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #ffffff;
  opacity: 0;
  transition: all 0.3s ease;
  cursor: pointer;
  z-index: 2;
}

.avatar-wrapper:hover .avatar-upload-overlay {
  opacity: 1;
}

.avatar-upload-overlay svg {
  width: 28px;
  height: 28px;
}

.avatar-upload-overlay span {
  font-size: 11px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.username {
  font-size: 22px;
  font-weight: 600;
  color: #000000;
  margin: 0 0 8px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-email {
  font-size: 13px;
  color: #6b7280;
  margin: 0 0 16px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.role-badge {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
  border-radius: 24px;
  font-size: 13px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 14px 18px;
  background: transparent;
  border: none;
  border-radius: 12px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.nav-item svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.nav-item:hover {
  background: rgba(0, 0, 0, 0.04);
}

.nav-item.is-active {
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
}

.profile-main {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.info-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-wrapper {
  width: 48px;
  height: 48px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-wrapper svg {
  width: 24px;
  height: 24px;
  color: #000000;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-title {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.card-subtitle {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.edit-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.edit-btn svg {
  width: 16px;
  height: 16px;
}

.edit-btn span {
  font-size: 14px;
}

.edit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 14px;
  transition: all 0.2s ease;
}

.info-item:hover {
  background: rgba(0, 0, 0, 0.04);
}

.info-item.full-width {
  grid-column: span 2;
}

.item-icon {
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.item-icon svg {
  width: 18px;
  height: 18px;
  color: #374151;
}

.item-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-content label {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.item-content span {
  font-size: 15px;
  color: #000000;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.bio-text {
  font-size: 14px;
  color: #374151;
  line-height: 1.7;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.role-tag {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
}

.role-tag.candidate {
  background: rgba(0, 0, 0, 0.06);
  color: #000000;
}

.role-tag.interviewer {
  background: rgba(0, 0, 0, 0.06);
  color: #000000;
}

.role-tag.admin {
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
}

.status-tag {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
}

.status-tag.verified {
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
}

.status-tag.unverified {
  background: rgba(0, 0, 0, 0.06);
  color: #6b7280;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border: none;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
  text-align: left;
}

.action-btn svg {
  width: 20px;
  height: 20px;
}

.action-btn.secondary {
  background: rgba(0, 0, 0, 0.02);
  color: #000000;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.action-btn.secondary:hover {
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.action-btn.danger {
  width: 100%;
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
}

.action-btn.danger:hover {
  background: #1a1a1a;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.btn-icon {
  width: 44px;
  height: 44px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-icon svg {
  width: 20px;
  height: 20px;
  color: #374151;
}

.action-btn.danger .btn-icon {
  background: rgba(255, 255, 255, 0.1);
}

.action-btn.danger .btn-icon svg {
  color: #ffffff;
}

.btn-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.btn-title {
  font-size: 15px;
  font-weight: 600;
  color: inherit;
}

.btn-desc {
  font-size: 12px;
  color: #6b7280;
  font-weight: 400;
}

.action-btn.danger .btn-desc {
  color: rgba(255, 255, 255, 0.7);
}

.danger-zone {
  padding-top: 24px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.danger-title {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

@media (max-width: 1024px) {
  .profile-layout {
    grid-template-columns: 1fr;
  }

  .profile-sidebar {
    max-width: 400px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .page-content {
    padding: 32px 20px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .info-item.full-width {
    grid-column: span 1;
  }

  .action-grid {
    grid-template-columns: 1fr;
  }
}

.logout-section {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

.logout-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 24px;
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.logout-btn svg {
  width: 20px;
  height: 20px;
}

.logout-btn:hover {
  background: #1a1a1a;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.logout-btn.secondary {
  background: rgba(0, 0, 0, 0.04);
  color: #000000;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.logout-btn.secondary:hover {
  background: rgba(0, 0, 0, 0.06);
  border-color: rgba(0, 0, 0, 0.12);
}

@media (max-width: 768px) {
  .logout-section {
    flex-direction: column;
  }
}

.edit-dialog {
  --el-dialog-bg-color: transparent;
  --el-dialog-padding-primary: 0;
}

.edit-dialog :deep(.el-dialog__header) {
  padding: 0;
  margin: 0;
}

.edit-dialog :deep(.el-dialog__body) {
  padding: 0;
}

.edit-dialog :deep(.el-dialog__footer) {
  padding: 0;
  margin: 0;
}

.dialog-header {
  position: relative;
  padding: 32px 40px 24px;
  background: #ffffff;
  border-radius: 20px 20px 0 0;
}

.header-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%);
  pointer-events: none;
}

.header-content {
  position: relative;
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-icon {
  width: 56px;
  height: 56px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-icon svg {
  width: 28px;
  height: 28px;
  color: #000000;
}

.header-text {
  flex: 1;
}

.dialog-title {
  font-size: 22px;
  font-weight: 600;
  color: #000000;
  margin: 0 0 6px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.dialog-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.close-btn {
  width: 40px;
  height: 40px;
  background: rgba(0, 0, 0, 0.04);
  border: none;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.close-btn svg {
  width: 20px;
  height: 20px;
  color: #374151;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.08);
}

.edit-tabs {
  background: #ffffff;
  padding: 0 40px;
}

.edit-tabs :deep(.el-tabs__header) {
  margin: 0 0 28px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.edit-tabs :deep(.el-tabs__nav-wrap::after) {
  display: none;
}

.edit-tabs :deep(.el-tabs__item) {
  padding: 0 0 16px 0;
  margin-right: 40px;
  font-size: 15px;
  font-weight: 500;
  color: #6b7280;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.edit-tabs :deep(.el-tabs__item:hover) {
  color: #000000;
}

.edit-tabs :deep(.el-tabs__item.is-active) {
  color: #000000;
  border-bottom-color: #000000;
}

.edit-tabs :deep(.el-tabs__active-bar) {
  display: none;
}

.tab-content {
  padding-bottom: 8px;
}

.form-section {
  margin-bottom: 32px;
}

.form-section:last-child {
  margin-bottom: 0;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.section-title svg {
  width: 20px;
  height: 20px;
  color: #000000;
}

.section-title span {
  font-size: 15px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-section :deep(.el-form-item) {
  margin-bottom: 24px;
}

.form-section :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-section :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.02);
  padding: 12px 16px;
  transition: all 0.2s ease;
}

.form-section :deep(.el-input__wrapper:hover) {
  border-color: rgba(0, 0, 0, 0.2);
  background: rgba(0, 0, 0, 0.03);
}

.form-section :deep(.el-input__wrapper.is-focus) {
  border-color: #000000;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.form-section :deep(.el-input__inner) {
  font-size: 14px;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-section :deep(.el-input__prefix) {
  color: #6b7280;
}

.form-section :deep(.el-textarea__inner) {
  border-radius: 10px;
  box-shadow: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.02);
  padding: 12px 16px;
  font-size: 14px;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
  transition: all 0.2s ease;
}

.form-section :deep(.el-textarea__inner:hover) {
  border-color: rgba(0, 0, 0, 0.2);
  background: rgba(0, 0, 0, 0.03);
}

.form-section :deep(.el-textarea__inner:focus) {
  border-color: #000000;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.action-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-item {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 18px 20px;
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.action-item:hover {
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.1);
  transform: translateX(4px);
}

.action-icon {
  width: 44px;
  height: 44px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.action-icon svg {
  width: 20px;
  height: 20px;
  color: #374151;
}

.action-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.action-name {
  font-size: 15px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.action-desc {
  font-size: 13px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.action-arrow {
  width: 20px;
  height: 20px;
  color: #9ca3af;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.action-item:hover .action-arrow {
  color: #000000;
  transform: translateX(4px);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 40px 32px;
  background: #ffffff;
  border-radius: 0 0 20px 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.dialog-footer .el-button {
  padding: 12px 28px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 10px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.dialog-footer .el-button--primary {
  background: rgba(0, 0, 0, 0.95);
  border-color: rgba(0, 0, 0, 0.95);
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dialog-footer .el-button--primary:hover {
  background: #1a1a1a;
  border-color: #1a1a1a;
}

.dialog-footer .el-button--primary:disabled {
  background: #d1d5db;
  border-color: #d1d5db;
  color: #9ca3af;
  cursor: not-allowed;
}

.dialog-footer .el-button--primary svg {
  width: 16px;
  height: 16px;
}

.password-dialog {
  --el-dialog-bg-color: transparent;
  --el-dialog-padding-primary: 0;
}

.password-dialog :deep(.el-dialog__header) {
  padding: 0;
  margin: 0;
}

.password-dialog :deep(.el-dialog__body) {
  padding: 0;
}

.password-dialog :deep(.el-dialog__footer) {
  padding: 0;
  margin: 0;
}

.password-form {
  background: #ffffff;
  padding: 0 40px 24px;
}

.password-form :deep(.el-form-item) {
  margin-bottom: 24px;
}

.password-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.password-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.02);
  padding: 12px 16px;
  transition: all 0.2s ease;
}

.password-form :deep(.el-input__wrapper:hover) {
  border-color: rgba(0, 0, 0, 0.2);
  background: rgba(0, 0, 0, 0.03);
}

.password-form :deep(.el-input__wrapper.is-focus) {
  border-color: #000000;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.password-form :deep(.el-input__inner) {
  font-size: 14px;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.password-form :deep(.el-input__prefix) {
  color: #6b7280;
}

.password-form :deep(.el-input__prefix svg) {
  width: 16px;
  height: 16px;
}

.password-form :deep(.el-input__suffix-inner) {
  color: #6b7280;
}

.password-form :deep(.el-input__suffix-inner:hover) {
  color: #000000;
}

.notification-settings {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.notification-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.notification-item:last-child {
  border-bottom: none;
}

.notification-info {
  flex: 1;
}

.notification-info h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.notification-info p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
  line-height: 1.5;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.notification-actions {
  margin-top: 32px;
  display: flex;
  justify-content: flex-end;
}

.notification-actions .el-button {
  border-radius: 10px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.notification-actions .el-button--primary {
  background: #000000;
  border-color: #000000;
  color: #ffffff;
  transition: all 0.2s ease;
}

.notification-actions .el-button--primary:hover {
  background: rgba(0, 0, 0, 0.8);
  border-color: rgba(0, 0, 0, 0.8);
}

.notification-actions .el-button--primary svg {
  width: 16px;
  height: 16px;
  margin-right: 8px;
}

.sidebar-divider {
  height: 1px;
  background: rgba(0, 0, 0, 0.06);
  margin: 16px 0;
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quick-actions-title {
  font-size: 12px;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 8px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.quick-action-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  text-align: left;
}

.quick-action-item:hover {
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.08);
  transform: translateX(4px);
}

.action-icon {
  width: 36px;
  height: 36px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.action-icon svg {
  width: 18px;
  height: 18px;
  color: #000000;
}

.action-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.action-name {
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.action-desc {
  font-size: 12px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stats-card {
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.05) 100%);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.stats-title {
  font-size: 12px;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 16px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  line-height: 1;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stat-label {
  font-size: 11px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.premium-banner {
  background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  overflow: hidden;
}

.premium-banner::before {
  content: "";
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%);
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  50% {
    transform: translate(-10%, -10%) rotate(180deg);
  }
}

.premium-icon {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.premium-icon svg {
  width: 20px;
  height: 20px;
  color: #ffd700;
}

.premium-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.premium-content h5 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.premium-content p {
  margin: 0;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.4;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.premium-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.premium-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}
</style>
