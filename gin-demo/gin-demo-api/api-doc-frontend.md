# 前端调用接口文档

> **基础路径**：`/api/v1`  
> **返回格式**：JSON，统一响应结构 `{code, data, msg}`  
> - `code`: 0 表示成功，7 表示失败
> - `data`: 响应数据
> - `msg`: 提示消息

---

## 目录

- [公共接口（无需鉴权）](#公共接口无需鉴权)
  - [获取图形验证码](#1-获取图形验证码)
  - [用户登录](#2-用户登录)
- [用户管理接口（需要鉴权）](#用户管理接口需要鉴权)
  - [分页获取用户列表](#3-分页获取用户列表)
  - [创建用户](#4-创建用户)
  - [修改用户](#5-修改用户)
  - [删除用户](#6-删除用户)
  - [批量删除用户](#7-批量删除用户)
  - [修改用户状态](#8-修改用户状态)
  - [重置密码](#9-重置密码)
  - [修改个人信息](#10-修改个人信息)
  - [修改个人密码](#11-修改个人密码)
  - [查询用户详情](#12-查询用户详情)
- [登录日志管理接口（需要鉴权）](#登录日志管理接口需要鉴权)
  - [分页获取登录日志列表](#5-分页获取登录日志列表)
  - [根据ID删除登录日志](#6-根据id删除登录日志)
  - [批量删除登录日志](#7-批量删除登录日志)
  - [清空登录日志](#8-清空登录日志)
- [操作日志管理接口（需要鉴权）](#操作日志管理接口需要鉴权)
  - [分页获取操作日志列表](#1-分页获取操作日志列表)
  - [根据ID删除操作日志](#2-根据id删除操作日志)
  - [批量删除操作日志](#3-批量删除操作日志)
  - [清空操作日志](#4-清空操作日志)
- [岗位管理接口（需要鉴权）](#岗位管理接口需要鉴权)
  - [分页获取岗位列表](#1-分页获取岗位列表)
  - [创建岗位](#2-创建岗位)
  - [修改岗位](#3-修改岗位)
  - [删除岗位](#4-删除岗位)
  - [批量删除岗位](#5-批量删除岗位)
  - [修改岗位状态](#6-修改岗位状态)
  - [查询岗位详情](#7-查询岗位详情)
  - [获取岗位下拉列表](#8-获取岗位下拉列表)
- [角色管理接口（需要鉴权）](#角色管理接口需要鉴权)
  - [分页获取角色列表](#1-分页获取角色列表)
  - [创建角色](#2-创建角色)
  - [修改角色](#3-修改角色)
  - [删除角色](#4-删除角色)
  - [批量删除角色](#5-批量删除角色)
  - [修改角色状态](#6-修改角色状态)
  - [查询角色详情](#7-查询角色详情)
  - [查询角色菜单id列表](#8-查询角色菜单id列表)
  - [分配权限](#9-分配权限)
- [部门管理接口（需要鉴权）](#部门管理接口需要鉴权)
  - [查询部门列表](#1-查询部门列表)
  - [创建部门](#2-创建部门)
  - [查询部门详情](#3-查询部门详情)
  - [修改部门](#4-修改部门)
  - [删除部门](#5-删除部门)
  - [获取部门下拉列表](#6-获取部门下拉列表)
  - [获取部门下的用户](#7-获取部门下的用户)
- [菜单管理接口（需要鉴权）](#菜单管理接口需要鉴权)
  - [分页获取菜单列表](#1-分页获取菜单列表)
  - [创建菜单](#2-创建菜单)
  - [根据id查询菜单](#3-根据id查询菜单)
  - [修改菜单](#4-修改菜单)
  - [删除菜单](#5-删除菜单)
  - [批量删除菜单](#6-批量删除菜单)
- [菜单管理接口（需要鉴权）](#菜单管理接口需要鉴权)
  - [分页获取菜单列表](#1-分页获取菜单列表)
  - [创建菜单](#2-创建菜单)
  - [根据id查询菜单](#3-根据id查询菜单)
  - [修改菜单](#4-修改菜单)
  - [删除菜单](#5-删除菜单)
  - [批量删除菜单](#6-批量删除菜单)
- [文件上传接口（需要鉴权）](#文件上传接口需要鉴权)
  - [上传图片](#1-上传图片)
- [主机管理接口（需要鉴权）](#主机管理接口需要鉴权)
  - [获取主机列表](#1-获取主机列表)
  - [分页获取主机列表](#2-分页获取主机列表)
  - [根据ID获取主机](#3-根据id获取主机)
  - [根据名称获取主机](#4-根据名称获取主机)
  - [根据IP查询主机（单条）](#5-根据ip查询主机单条)
  - [根据实例ID查询主机](#6-根据实例id查询主机)
  - [创建主机](#7-创建主机)
  - [更新主机](#8-更新主机)
  - [删除主机](#9-删除主机)
  - [根据分组ID获取主机列表](#10-根据分组id获取主机列表)
  - [根据主机名称模糊查询](#11-根据主机名称模糊查询)
  - [根据IP查询（列表）](#12-根据ip查询列表)
  - [根据状态查询](#13-根据状态查询)
  - [从Excel导入主机](#14-从excel导入主机)
  - [同步主机基本信息](#15-同步主机基本信息)
- [资产分组管理接口（需要鉴权）](#资产分组管理接口需要鉴权)
  - [查询所有资产分组](#1-查询所有资产分组)
  - [查询所有资产分组及关联主机](#2-查询所有资产分组及关联主机)
  - [根据名称查询资产分组](#3-根据名称查询资产分组)
  - [新增资产分组](#4-新增资产分组)
  - [更新资产分组](#5-更新资产分组)
  - [删除资产分组](#6-删除资产分组)
- [账号认证管理接口（需要鉴权）](#账号认证管理接口需要鉴权)
  - [创建账号](#1-创建账号)
  - [更新账号](#2-更新账号)
  - [删除账号](#3-删除账号)
  - [根据ID查询账号](#4-根据id查询账号)
  - [获取账号列表（分页）](#5-获取账号列表分页)
  - [获取账号列表（不分页）](#6-获取账号列表不分页)
  - [解密密码](#7-解密密码)
  - [根据类型查询账号](#8-根据类型查询账号)
  - [根据别名查询账号](#9-根据别名查询账号)
- [认证说明](#认证说明)

---

## 公共接口（无需鉴权）

### 1. 获取图形验证码

**接口信息**
- **路径**：`GET /api/v1/captcha`
- **方法**：GET
- **鉴权**：无需鉴权
- **Content-Type**：无需

**请求参数**：无

**响应数据**
```json
{
  "code": 0,
  "data": {
    "idKey": "Z3e4hKfNSPvp6y9bpG3p",
    "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgA..."
  },
  "msg": "成功"
}
```

**字段说明**
- `idKey` (string): 验证码标识，登录时需要传递此值
- `image` (string): Base64 编码的验证码图片，可直接用于 `<img>` 标签的 `src` 属性

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/captcha');
const { idKey, image } = response.data.data;

// 显示验证码图片
document.getElementById('captcha-img').src = image;
// 保存 idKey，登录时使用
localStorage.setItem('captchaIdKey', idKey);

// 使用 Fetch
fetch('/api/v1/captcha')
  .then(res => res.json())
  .then(data => {
    if (data.code === 0) {
      const { idKey, image } = data.data;
      document.getElementById('captcha-img').src = image;
      localStorage.setItem('captchaIdKey', idKey);
    }
  });
```

---

### 2. 用户登录

**接口信息**
- **路径**：`POST /api/v1/login`
- **方法**：POST
- **鉴权**：无需鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| username | string | 是 | 用户名 |
| password | string | 是 | 密码 |
| image | string | 是 | 验证码答案（4-6位数字） |
| id_key | string | 是 | 验证码标识（从 `/captcha` 接口获取） |

**请求示例**
```json
{
  "username": "admin",
  "password": "123456",
  "image": "1234",
  "id_key": "Z3e4hKfNSPvp6y9bpG3p"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "admin",
      "nickname": "管理员",
      "icon": "",
      "email": "admin@example.com",
      "phone": "13800000000",
      "note": ""
    }
  },
  "msg": "成功"
}
```

**错误响应示例**
```json
{
  "code": 7,
  "data": {},
  "msg": "验证码错误"
}
```

**常见错误消息**
- `"验证码错误"` - 验证码输入错误
- `"用户名或密码错误"` - 用户名不存在或密码错误
- `"账号已被禁用"` - 账号状态为禁用
- `"缺少参数"` - 请求参数不完整

**前端调用示例**
```javascript
// 完整登录流程
async function login(username, password, captchaCode) {
  try {
    // 1. 获取验证码（如果还没有）
    const captchaRes = await axios.get('/api/v1/captcha');
    const { idKey, image } = captchaRes.data.data;
    
    // 2. 显示验证码图片
    document.getElementById('captcha-img').src = image;
    
    // 3. 用户输入验证码后，提交登录
    const loginRes = await axios.post('/api/v1/login', {
      username: username,
      password: password,
      image: captchaCode,  // 用户输入的验证码
      id_key: idKey
    });
    
    // 4. 处理响应
    if (loginRes.data.code === 0) {
      const { token, user } = loginRes.data.data;
      
      // 保存 token 和用户信息
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      // 设置全局请求头
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      // 跳转到主页
      window.location.href = '/dashboard';
    } else {
      alert(loginRes.data.msg);
      // 刷新验证码
      refreshCaptcha();
    }
  } catch (error) {
    console.error('登录失败:', error);
    alert('登录失败，请稍后重试');
  }
}

// 使用示例
login('admin', '123456', '1234');
```

---

## 用户管理接口（需要鉴权）

### 3. 分页获取用户列表

**接口信息**
- **路径**：`GET /api/v1/users`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 | 默认值 |
|------|------|------|------|--------|
| page | int | 否 | 页码 | 1 |
| limit | int | 否 | 每页数量 | 10 |
| key | string | 否 | 搜索关键字（用户名、昵称、邮箱、手机号） | - |
| sort | string | 否 | 排序字段 | create_time DESC |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "username": "admin",
        "nickname": "管理员",
        "status": 1,
        "post_id": 1,
        "dept_id": 3,
        "role_id": 2,
        "email": "admin@example.com",
        "phone": "13800000000",
        "note": ""
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getUserList(page = 1, limit = 10, keyword = '') {
  try {
    const params = {
      page: page,
      limit: limit
    };
    
    if (keyword) {
      params.key = keyword;
    }
    
    const response = await axios.get('/api/v1/users', {
      params: params,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { list, count } = response.data.data;
      return { list, count };
    }
  } catch (error) {
    console.error('获取用户列表失败:', error);
  }
}
```

---

### 4. 创建用户

**接口信息**
- **路径**：`POST /api/v1/users`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| postId | int | 是 | 岗位ID |
| roleId | uint | 是 | 角色ID |
| deptId | int | 是 | 部门ID |
| username | string | 是 | 用户名 |
| password | string | 是 | 密码 |
| nickname | string | 是 | 昵称 |
| phone | string | 是 | 手机号 |
| email | string | 是 | 邮箱 |
| note | string | 否 | 备注 |
| status | int | 是 | 状态：1-启用，2-禁用 |

**请求示例**
```json
{
  "postId": 1,
  "roleId": 2,
  "deptId": 3,
  "username": "alice",
  "password": "123456",
  "nickname": "Alice",
  "phone": "13800000000",
  "email": "alice@example.com",
  "note": "新员工",
  "status": 1
}
```

**成功响应**
```json
{
  "code": 0,
  "data": true,
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function createUser(userData) {
  try {
    const response = await axios.post('/api/v1/users', userData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('创建用户成功');
      // 刷新用户列表
      loadUserList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('创建用户失败:', error);
    alert('创建用户失败');
  }
}

// 使用示例
createUser({
  postId: 1,
  roleId: 2,
  deptId: 3,
  username: 'alice',
  password: '123456',
  nickname: 'Alice',
  phone: '13800000000',
  email: 'alice@example.com',
  note: '新员工',
  status: 1
});
```

---

### 5. 修改用户

**接口信息**
- **路径**：`PUT /api/v1/users`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 用户ID |
| postId | int | 是 | 岗位ID |
| roleId | uint | 是 | 角色ID |
| deptId | int | 是 | 部门ID |
| username | string | 是 | 用户名 |
| nickname | string | 是 | 昵称 |
| phone | string | 是 | 手机号 |
| email | string | 是 | 邮箱 |
| note | string | 否 | 备注 |
| status | int | 是 | 状态：1-启用，2-禁用 |

**请求示例**
```json
{
  "id": 1,
  "postId": 1,
  "roleId": 2,
  "deptId": 3,
  "username": "alice",
  "nickname": "Alice",
  "phone": "13800000000",
  "email": "alice@example.com",
  "note": "更新备注",
  "status": 1
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改用户成功"
}
```

**前端调用示例**
```javascript
async function updateUser(userData) {
  try {
    const response = await axios.put('/api/v1/users', userData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('修改用户成功');
      loadUserList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('修改用户失败:', error);
  }
}
```

---

### 6. 删除用户

**接口信息**
- **路径**：`DELETE /api/v1/users/:id`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 用户ID |

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "删除用户成功"
}
```

**前端调用示例**
```javascript
async function deleteUser(id) {
  if (!confirm('确定要删除该用户吗？')) {
    return;
  }
  
  try {
    const response = await axios.delete(`/api/v1/users/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('删除成功');
      loadUserList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('删除用户失败:', error);
  }
}
```

---

### 7. 批量删除用户

**接口信息**
- **路径**：`DELETE /api/v1/users/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array[int] | 是 | 用户ID数组 |

**请求示例**
```json
{
  "ids": [1, 2, 3, 4, 5]
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "批量删除用户成功"
}
```

**前端调用示例**
```javascript
async function batchDeleteUsers(ids) {
  if (!ids || ids.length === 0) {
    alert('请选择要删除的用户');
    return;
  }
  
  if (!confirm(`确定要删除选中的 ${ids.length} 个用户吗？`)) {
    return;
  }
  
  try {
    const response = await axios.delete('/api/v1/users/batch', {
      data: { ids: ids },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data.code === 0) {
      alert('批量删除成功');
      loadUserList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('批量删除失败:', error);
  }
}
```

---

### 8. 修改用户状态

**接口信息**
- **路径**：`PUT /api/v1/users/:id/status`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**
- **Path参数**：`id` (int) 用户ID
- **Query参数**：`status` (int) 状态：1-启用，2-禁用

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改用户状态成功"
}
```

**前端调用示例**
```javascript
async function updateUserStatus(userId, status) {
  try {
    const response = await axios.put(`/api/v1/users/${userId}/status?status=${status}`, null, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('修改状态成功');
      loadUserList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('修改用户状态失败:', error);
  }
}

// 使用示例：启用用户
updateUserStatus(1, 1);

// 使用示例：禁用用户
updateUserStatus(1, 2);
```

---

### 9. 重置密码

**接口信息**
- **路径**：`PUT /api/v1/users/reset-password`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 用户ID |
| password | string | 是 | 新密码 |

**请求示例**
```json
{
  "id": 1,
  "password": "newpassword123"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "重置密码成功"
}
```

**前端调用示例**
```javascript
async function resetPassword(userId, newPassword) {
  try {
    const response = await axios.put('/api/v1/users/reset-password', {
      id: userId,
      password: newPassword
    }, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('重置密码成功');
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('重置密码失败:', error);
  }
}
```

---

### 10. 修改个人信息

**接口信息**
- **路径**：`PUT /api/v1/users/:id/profile`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
- **Path参数**：`id` (int) 用户ID
- **Body参数**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| nickname | string | 否 | 昵称 |
| icon | string | 否 | 头像 |
| email | string | 否 | 邮箱 |
| phone | string | 否 | 手机号 |
| note | string | 否 | 备注 |

**请求示例**
```json
{
  "nickname": "新昵称",
  "icon": "https://example.com/avatar.jpg",
  "email": "newemail@example.com",
  "phone": "13900000000",
  "note": "更新备注"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改个人信息成功"
}
```

**前端调用示例**
```javascript
async function updateProfile(userId, profileData) {
  try {
    const response = await axios.put(`/api/v1/users/${userId}/profile`, profileData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('修改个人信息成功');
      // 更新本地存储的用户信息
      const user = JSON.parse(localStorage.getItem('user'));
      Object.assign(user, profileData);
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('修改个人信息失败:', error);
  }
}

// 使用示例
updateProfile(1, {
  nickname: '新昵称',
  email: 'newemail@example.com',
  phone: '13900000000'
});
```

---

### 11. 修改个人密码

**接口信息**
- **路径**：`PUT /api/v1/users/:id/password`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
- **Path参数**：`id` (int) 用户ID
- **Body参数**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| oldPassword | string | 是 | 旧密码 |
| newPassword | string | 是 | 新密码 |

**请求示例**
```json
{
  "oldPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改密码成功"
}
```

**错误响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "修改密码失败，旧密码错误"
}
```

**前端调用示例**
```javascript
async function updatePassword(userId, oldPassword, newPassword) {
  try {
    const response = await axios.put(`/api/v1/users/${userId}/password`, {
      oldPassword: oldPassword,
      newPassword: newPassword
    }, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('修改密码成功，请重新登录');
      // 清除token，跳转到登录页
      localStorage.removeItem('token');
      window.location.href = '/login';
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('修改密码失败:', error);
    alert('修改密码失败');
  }
}

// 使用示例
updatePassword(1, 'oldpassword', 'newpassword');
```

---

### 12. 查询用户详情

**接口信息**
- **路径**：`GET /api/v1/users/info`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 用户ID |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "username": "admin",
    "nickname": "管理员",
    "status": 1,
    "post_id": 1,
    "dept_id": 3,
    "role_id": 2,
    "email": "admin@example.com",
    "phone": "13800000000",
    "note": ""
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getUserInfo(userId) {
  try {
    const response = await axios.get('/api/v1/users/info', {
      params: { id: userId },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const userInfo = response.data.data;
      console.log('用户信息:', userInfo);
      return userInfo;
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('获取用户信息失败:', error);
  }
}

// 使用示例
getUserInfo(1);
```

---

## 登录日志管理接口（需要鉴权）

### 5. 分页获取登录日志列表

**接口信息**
- **路径**：`GET /api/v1/loginInfo`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 | 默认值 |
|------|------|------|------|--------|
| page | int | 否 | 页码 | 1 |
| limit | int | 否 | 每页数量 | 10 |
| key | string | 否 | 搜索关键字（用户名、IP、登录地点） | - |
| sort | string | 否 | 排序字段 | login_time DESC |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "username": "admin",
        "ip_address": "192.168.1.100",
        "login_location": "局域网",
        "browser": "Chrome",
        "os": "Windows 10/11",
        "login_status": 1,
        "message": "登录成功",
        "login_time": "2024-01-15T10:30:00Z"
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getLoginInfoList(page = 1, limit = 10, keyword = '') {
  try {
    const params = {
      page: page,
      limit: limit
    };
    
    if (keyword) {
      params.key = keyword;
    }
    
    const response = await axios.get('/api/v1/loginInfo', {
      params: params,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { list, count } = response.data.data;
      console.log('登录日志列表:', list);
      console.log('总数:', count);
      return { list, count };
    }
  } catch (error) {
    console.error('获取登录日志列表失败:', error);
  }
}

// 使用示例
// 获取第一页，每页10条
getLoginInfoList(1, 10);

// 搜索包含 "admin" 的日志
getLoginInfoList(1, 10, 'admin');
```

---

### 6. 根据ID删除登录日志

**接口信息**
- **路径**：`DELETE /api/v1/loginInfo/:id`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 登录日志ID |

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "删除登录日志成功"
}
```

**前端调用示例**
```javascript
async function deleteLoginInfo(id) {
  try {
    const response = await axios.delete(`/api/v1/loginInfo/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('删除成功');
      // 刷新列表
      loadLoginInfoList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('删除登录日志失败:', error);
    alert('删除失败');
  }
}

// 使用示例
deleteLoginInfo(1);
```

---

### 7. 批量删除登录日志

**接口信息**
- **路径**：`DELETE /api/v1/loginInfo/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array[int] | 是 | 登录日志ID数组 |

**请求示例**
```json
{
  "ids": [1, 2, 3, 4, 5]
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "批量删除登录日志成功"
}
```

**前端调用示例**
```javascript
async function batchDeleteLoginInfo(ids) {
  try {
    if (!ids || ids.length === 0) {
      alert('请选择要删除的登录日志');
      return;
    }
    
    const response = await axios.delete('/api/v1/loginInfo/batch', {
      data: { ids: ids },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data.code === 0) {
      alert('批量删除成功');
      // 刷新列表
      loadLoginInfoList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('批量删除失败:', error);
    alert('批量删除失败');
  }
}

// 使用示例
// 删除选中的日志
const selectedIds = [1, 2, 3];
batchDeleteLoginInfo(selectedIds);
```

---

### 8. 清空登录日志

**接口信息**
- **路径**：`DELETE /api/v1/loginInfo/clear`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "清空登录日志成功"
}
```

**前端调用示例**
```javascript
async function clearAllLoginInfo() {
  // 确认操作
  if (!confirm('确定要清空所有登录日志吗？此操作不可恢复！')) {
    return;
  }
  
  try {
    const response = await axios.delete('/api/v1/loginInfo/clear', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('清空成功');
      // 刷新列表
      loadLoginInfoList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('清空登录日志失败:', error);
    alert('清空失败');
  }
}

// 使用示例
clearAllLoginInfo();
```

---

## 操作日志管理接口（需要鉴权）

### 1. 分页获取操作日志列表

**接口信息**
- **路径**：`GET /api/v1/operationLogs`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 | 默认值 |
|------|------|------|------|--------|
| page | int | 否 | 页码 | 1 |
| limit | int | 否 | 每页数量 | 10 |
| key | string | 否 | 搜索关键字（用户名、IP、URL、操作描述） | - |
| sort | string | 否 | 排序字段 | create_time DESC |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "admin_id": 1,
        "username": "admin",
        "method": "GET",
        "ip": "192.168.1.100",
        "url": "/api/v1/users",
        "description": "查询用户列表",
        "create_time": "2024-01-15T10:30:00Z"
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getOperationLogList(page = 1, limit = 10, keyword = '') {
  try {
    const params = {
      page: page,
      limit: limit
    };
    
    if (keyword) {
      params.key = keyword;
    }
    
    const response = await axios.get('/api/v1/operationLogs', {
      params: params,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { list, count } = response.data.data;
      console.log('操作日志列表:', list);
      console.log('总数:', count);
      return { list, count };
    }
  } catch (error) {
    console.error('获取操作日志列表失败:', error);
  }
}

// 使用示例
// 获取第一页，每页10条
getOperationLogList(1, 10);

// 搜索包含 "admin" 的日志
getOperationLogList(1, 10, 'admin');
```

---

### 2. 根据ID删除操作日志

**接口信息**
- **路径**：`DELETE /api/v1/operationLogs/:id`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 操作日志ID |

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "删除操作日志成功"
}
```

**前端调用示例**
```javascript
async function deleteOperationLog(id) {
  try {
    const response = await axios.delete(`/api/v1/operationLogs/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('删除成功');
      // 刷新列表
      loadOperationLogList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('删除操作日志失败:', error);
    alert('删除失败');
  }
}

// 使用示例
deleteOperationLog(1);
```

---

### 3. 批量删除操作日志

**接口信息**
- **路径**：`DELETE /api/v1/operationLogs/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array[int] | 是 | 操作日志ID数组 |

**请求示例**
```json
{
  "ids": [1, 2, 3, 4, 5]
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "批量删除操作日志成功"
}
```

**前端调用示例**
```javascript
async function batchDeleteOperationLog(ids) {
  try {
    if (!ids || ids.length === 0) {
      alert('请选择要删除的操作日志');
      return;
    }
    
    const response = await axios.delete('/api/v1/operationLogs/batch', {
      data: { ids: ids },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data.code === 0) {
      alert('批量删除成功');
      // 刷新列表
      loadOperationLogList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('批量删除失败:', error);
    alert('批量删除失败');
  }
}

// 使用示例
// 删除选中的日志
const selectedIds = [1, 2, 3];
batchDeleteOperationLog(selectedIds);
```

---

### 4. 清空操作日志

**接口信息**
- **路径**：`DELETE /api/v1/operationLogs/clear`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "清空操作日志成功"
}
```

**前端调用示例**
```javascript
async function clearAllOperationLog() {
  // 确认操作
  if (!confirm('确定要清空所有操作日志吗？此操作不可恢复！')) {
    return;
  }
  
  try {
    const response = await axios.delete('/api/v1/operationLogs/clear', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('清空成功');
      // 刷新列表
      loadOperationLogList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('清空操作日志失败:', error);
    alert('清空失败');
  }
}

// 使用示例
clearAllOperationLog();
```

---

## 岗位管理接口（需要鉴权）

### 1. 分页获取岗位列表

**接口信息**
- **路径**：`GET /api/v1/posts`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码，默认 1 |
| limit | int | 否 | 每页数量，默认 10 |
| key | string | 否 | 搜索关键字（岗位编码、岗位名称） |
| sort | string | 否 | 排序字段，默认 create_time DESC |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "post_code": "CEO",
        "post_name": "首席执行官",
        "post_status": 1,
        "create_time": "2024-01-15T10:00:00Z",
        "remark": "公司最高管理者"
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/posts', {
  params: {
    page: 1,
    limit: 10,
    key: 'CEO',
    sort: 'create_time DESC'
  }
});

if (response.data.code === 0) {
  const { list, count } = response.data.data;
  console.log('岗位列表:', list);
  console.log('总数:', count);
}
```

---

### 2. 创建岗位

**接口信息**
- **路径**：`POST /api/v1/posts`
- **方法**：POST
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| post_code | string | 是 | 岗位编码 |
| post_name | string | 是 | 岗位名称 |
| post_status | int | 是 | 状态：1-正常，2-停用 |
| remark | string | 否 | 备注 |

**请求示例**
```json
{
  "post_code": "CTO",
  "post_name": "首席技术官",
  "post_status": 1,
  "remark": "负责技术研发"
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "创建岗位成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.post('/api/v1/posts', {
  post_code: 'CTO',
  post_name: '首席技术官',
  post_status: 1,
  remark: '负责技术研发'
});

if (response.data.code === 0) {
  console.log('创建成功');
} else {
  console.error('创建失败:', response.data.msg);
}
```

---

### 3. 修改岗位

**接口信息**
- **路径**：`PUT /api/v1/posts`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 岗位ID |
| post_code | string | 是 | 岗位编码 |
| post_name | string | 是 | 岗位名称 |
| post_status | int | 是 | 状态：1-正常，2-停用 |
| remark | string | 否 | 备注 |

**请求示例**
```json
{
  "id": 1,
  "post_code": "CTO",
  "post_name": "首席技术官",
  "post_status": 1,
  "remark": "负责技术研发和管理"
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改岗位成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/posts', {
  id: 1,
  post_code: 'CTO',
  post_name: '首席技术官',
  post_status: 1,
  remark: '负责技术研发和管理'
});

if (response.data.code === 0) {
  console.log('修改成功');
}
```

---

### 4. 删除岗位

**接口信息**
- **路径**：`DELETE /api/v1/posts/{id}`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 岗位ID（路径参数） |

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "删除岗位成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const postId = 1;
const response = await axios.delete(`/api/v1/posts/${postId}`);

if (response.data.code === 0) {
  console.log('删除成功');
}
```

---

### 5. 批量删除岗位

**接口信息**
- **路径**：`DELETE /api/v1/posts/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array[uint] | 是 | 岗位ID列表 |

**请求示例**
```json
{
  "ids": [1, 2, 3]
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "批量删除岗位成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.delete('/api/v1/posts/batch', {
  data: {
    ids: [1, 2, 3]
  }
});

if (response.data.code === 0) {
  console.log('批量删除成功');
}
```

---

### 6. 修改岗位状态

**接口信息**
- **路径**：`PUT /api/v1/posts/status`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 岗位ID |
| post_status | int | 是 | 状态：1-正常，2-停用 |

**请求示例**
```json
{
  "id": 1,
  "post_status": 2
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改岗位状态成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/posts/status', {
  id: 1,
  post_status: 2 // 停用
});

if (response.data.code === 0) {
  console.log('状态修改成功');
}
```

**注意**：使用 `UpdateUserPostStatusDto` 格式。

---

### 7. 查询岗位详情

**接口信息**
- **路径**：`GET /api/v1/posts/info`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 岗位ID |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "post_code": "CEO",
    "post_name": "首席执行官",
    "post_status": 1,
    "create_time": "2024-01-15T10:00:00Z",
    "remark": "公司最高管理者"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/posts/info', {
  params: { id: 1 }
});

if (response.data.code === 0) {
  const postInfo = response.data.data;
  console.log('岗位详情:', postInfo);
}
```

---

### 8. 获取岗位下拉列表

**接口信息**
- **路径**：`GET /api/v1/posts/select`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**：无

**响应数据**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "postName": "首席执行官"
    },
    {
      "id": 2,
      "postName": "首席技术官"
    }
  ],
  "msg": "成功"
}
```

**说明**：此接口只返回状态为正常（post_status = 1）的岗位，用于下拉选择框。返回的是 `UserPostVo` 格式，包含 `id` 和 `postName` 字段。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/posts/select');

if (response.data.code === 0) {
  const postList = response.data.data;
  // 填充下拉选择框
  const select = document.getElementById('post-select');
  postList.forEach(post => {
    const option = document.createElement('option');
    option.value = post.id;
    option.textContent = post.postName; // 使用 postName 字段
    select.appendChild(option);
  });
}
```

---

## 认证说明

### Token 使用方式

登录成功后，后续需要鉴权的接口请在请求头中加入：

```
Authorization: Bearer <token>
```

### 全局配置示例

**Axios 全局配置**
```javascript
// 设置请求拦截器，自动添加 token
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 设置响应拦截器，处理 token 过期
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // Token 过期或无效，跳转到登录页
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

**Fetch 封装示例**
```javascript
// 封装 fetch，自动添加 token
async function apiRequest(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  const response = await fetch(`/api/v1${url}`, {
    ...options,
    headers
  });
  
  return response.json();
}

// 使用示例
const data = await apiRequest('/users/info?id=1');
```

### 错误处理

所有接口统一返回格式：
```json
{
  "code": 0,    // 0 表示成功，7 表示失败
  "data": {},    // 响应数据
  "msg": "成功"  // 提示消息
}
```

**统一错误处理示例**
```javascript
function handleApiResponse(response) {
  if (response.code === 0) {
    return { success: true, data: response.data };
  } else {
    return { success: false, message: response.msg };
  }
}

// 使用示例
const result = handleApiResponse(await axios.get('/api/v1/users/info?id=1'));
if (result.success) {
  console.log('数据:', result.data);
} else {
  alert(result.message);
}
```

---

## 完整示例：登录流程

```javascript
// 1. 创建 Axios 实例
const api = axios.create({
  baseURL: '/api/v1',
  timeout: 10000
});

// 2. 请求拦截器：自动添加 token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 3. 响应拦截器：统一处理错误
api.interceptors.response.use(
  response => {
    if (response.data.code === 0) {
      return response.data;
    } else {
      return Promise.reject(new Error(response.data.msg));
    }
  },
  error => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// 4. 登录函数
async function login(username, password) {
  try {
    // 获取验证码
    const captcha = await api.get('/captcha');
    const { idKey, image } = captcha.data;
    
    // 显示验证码
    document.getElementById('captcha-img').src = image;
    
    // 用户输入验证码后登录
    const userInput = prompt('请输入验证码:');
    const result = await api.post('/login', {
      username,
      password,
      image: userInput,
      id_key: idKey
    });
    
    // 保存 token
    localStorage.setItem('token', result.data.token);
    localStorage.setItem('user', JSON.stringify(result.data.user));
    
    return result;
  } catch (error) {
    console.error('登录失败:', error.message);
    throw error;
  }
}

// 5. 使用示例
login('admin', '123456')
  .then(() => {
    console.log('登录成功');
    // 跳转到主页
    window.location.href = '/dashboard';
  })
  .catch(error => {
    alert('登录失败: ' + error.message);
  });
```

---

## 角色管理接口（需要鉴权）

### 1. 分页获取角色列表

**接口信息**
- **路径**：`GET /api/v1/roles`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码，默认 1 |
| limit | int | 否 | 每页数量，默认 10 |
| key | string | 否 | 搜索关键字（角色名称、角色编码） |
| sort | string | 否 | 排序字段，默认 create_time DESC |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "role_name": "管理员",
        "role_key": "admin",
        "status": 1,
        "description": "系统管理员",
        "create_time": "2024-01-15T10:00:00Z"
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/roles', {
  params: {
    page: 1,
    limit: 10,
    key: 'admin',
    sort: 'create_time DESC'
  }
});

if (response.data.code === 0) {
  const { list, count } = response.data.data;
  console.log('角色列表:', list);
  console.log('总数:', count);
}
```

---

### 2. 创建角色

**接口信息**
- **路径**：`POST /api/v1/roles`
- **方法**：POST
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| role_name | string | 是 | 角色名称 |
| role_key | string | 是 | 权限字符串（角色编码） |
| status | int | 是 | 状态：1-启用，2-禁用 |
| description | string | 否 | 描述 |

**请求示例**
```json
{
  "role_name": "普通用户",
  "role_key": "user",
  "status": 1,
  "description": "普通用户角色"
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "创建角色成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.post('/api/v1/roles', {
  role_name: '普通用户',
  role_key: 'user',
  status: 1,
  description: '普通用户角色'
});

if (response.data.code === 0) {
  console.log('创建成功');
} else {
  console.error('创建失败:', response.data.msg);
}
```

---

### 3. 修改角色

**接口信息**
- **路径**：`PUT /api/v1/roles`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 角色ID |
| role_name | string | 是 | 角色名称 |
| role_key | string | 是 | 权限字符串（角色编码） |
| status | int | 是 | 状态：1-启用，2-禁用 |
| description | string | 否 | 描述 |

**请求示例**
```json
{
  "id": 1,
  "role_name": "超级管理员",
  "role_key": "super_admin",
  "status": 1,
  "description": "超级管理员角色"
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改角色成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/roles', {
  id: 1,
  role_name: '超级管理员',
  role_key: 'super_admin',
  status: 1,
  description: '超级管理员角色'
});

if (response.data.code === 0) {
  console.log('修改成功');
}
```

---

### 4. 删除角色

**接口信息**
- **路径**：`DELETE /api/v1/roles/{id}`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 角色ID（路径参数） |

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "删除角色成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const roleId = 1;
const response = await axios.delete(`/api/v1/roles/${roleId}`);

if (response.data.code === 0) {
  console.log('删除成功');
}
```

---

### 5. 批量删除角色

**接口信息**
- **路径**：`DELETE /api/v1/roles/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array[uint] | 是 | 角色ID列表 |

**请求示例**
```json
{
  "ids": [1, 2, 3]
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "批量删除角色成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.delete('/api/v1/roles/batch', {
  data: {
    ids: [1, 2, 3]
  }
});

if (response.data.code === 0) {
  console.log('批量删除成功');
}
```

---

### 6. 修改角色状态

**接口信息**
- **路径**：`PUT /api/v1/roles/status`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 角色ID |
| status | int | 是 | 状态：1-启用，2-禁用 |

**请求示例**
```json
{
  "id": 1,
  "status": 2
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改角色状态成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/roles/status', {
  id: 1,
  status: 2 // 禁用
});

if (response.data.code === 0) {
  console.log('状态修改成功');
}
```

**注意**：使用 `UpdateUserRoleStatusDto` 格式。

---

### 7. 查询角色详情

**接口信息**
- **路径**：`GET /api/v1/roles/info`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 角色ID |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "role_name": "管理员",
    "role_key": "admin",
    "status": 1,
    "description": "系统管理员",
    "create_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/roles/info', {
  params: { id: 1 }
});

if (response.data.code === 0) {
  const roleInfo = response.data.data;
  console.log('角色详情:', roleInfo);
}
```

---

### 8. 查询角色菜单id列表

**接口信息**
- **路径**：`GET /api/v1/roles/menus`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| role_id | int | 是 | 角色ID |

**响应数据**
```json
{
  "code": 0,
  "data": [1, 2, 3, 5, 8],
  "msg": "成功"
}
```

**说明**：返回该角色已分配的菜单ID数组。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/roles/menus', {
  params: { role_id: 1 }
});

if (response.data.code === 0) {
  const menuIds = response.data.data;
  console.log('角色菜单ID列表:', menuIds);
  // 可以用于回显已选中的菜单权限
}
```

---

### 9. 分配权限

**接口信息**
- **路径**：`POST /api/v1/roles/permission`
- **方法**：POST
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| role_id | uint | 是 | 角色ID |
| menu_ids | array[uint] | 是 | 菜单ID列表 |

**请求示例**
```json
{
  "role_id": 1,
  "menu_ids": [1, 2, 3, 5, 8]
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "分配权限成功"
}
```

**说明**：此接口会先删除该角色的所有现有权限，然后分配新的权限。如果 `menu_ids` 为空数组，则只删除权限，不分配新权限。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.post('/api/v1/roles/permission', {
  role_id: 1,
  menu_ids: [1, 2, 3, 5, 8] // 选中的菜单ID列表
});

if (response.data.code === 0) {
  console.log('分配权限成功');
} else {
  console.error('分配权限失败:', response.data.msg);
}
```

**完整示例：分配权限流程**
```javascript
// 1. 获取角色详情
async function getRoleInfo(roleId) {
  const response = await axios.get('/api/v1/roles/info', {
    params: { id: roleId }
  });
  return response.data.data;
}

// 2. 获取角色已分配的菜单ID
async function getRoleMenuIds(roleId) {
  const response = await axios.get('/api/v1/roles/menus', {
    params: { role_id: roleId }
  });
  return response.data.data;
}

// 3. 分配权限
async function assignPermission(roleId, menuIds) {
  const response = await axios.post('/api/v1/roles/permission', {
    role_id: roleId,
    menu_ids: menuIds
  });
  return response.data;
}

// 使用示例
async function handleAssignPermission(roleId) {
  try {
    // 获取角色信息和已分配的菜单
    const roleInfo = await getRoleInfo(roleId);
    const currentMenuIds = await getRoleMenuIds(roleId);
    
    console.log('当前角色:', roleInfo);
    console.log('已分配的菜单ID:', currentMenuIds);
    
    // 假设用户选择了新的菜单ID
    const selectedMenuIds = [1, 2, 3, 5, 8];
    
    // 分配权限
    const result = await assignPermission(roleId, selectedMenuIds);
    if (result.code === 0) {
      console.log('权限分配成功');
    }
  } catch (error) {
    console.error('操作失败:', error);
  }
}
```

---

## 部门管理接口（需要鉴权）

### 1. 查询部门列表

**接口信息**
- **路径**：`GET /api/v1/depts`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**：无

**响应数据**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "parent_id": 0,
      "dept_type": 1,
      "dept_name": "总公司",
      "dept_status": 1,
      "create_time": "2024-01-15T10:00:00Z",
      "children": [
        {
          "id": 2,
          "parent_id": 1,
          "dept_type": 2,
          "dept_name": "技术中心",
          "dept_status": 1,
          "create_time": "2024-01-15T10:00:00Z",
          "children": [
            {
              "id": 3,
              "parent_id": 2,
              "dept_type": 3,
              "dept_name": "研发部",
              "dept_status": 1,
              "create_time": "2024-01-15T10:00:00Z",
              "children": []
            }
          ]
        }
      ]
    }
  ],
  "msg": "成功"
}
```

**说明**：返回树形结构的部门列表，每个部门包含其子部门（children）。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/depts');

if (response.data.code === 0) {
  const deptTree = response.data.data;
  console.log('部门树形列表:', deptTree);
  // 可以用于树形组件展示
}
```

---

### 2. 新增部门

**接口信息**
- **路径**：`POST /api/v1/depts`
- **方法**：POST
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| parent_id | uint | 是 | 父部门ID（顶级部门为0） |
| dept_type | uint | 是 | 部门类型：1-公司，2-中心，3-部门 |
| dept_name | string | 是 | 部门名称 |
| dept_status | int | 是 | 部门状态：1-正常，2-停用 |

**注意**：不需要传递 `id`、`create_time` 和 `children` 字段，这些字段会自动处理。

**请求示例**
```json
{
  "parent_id": 1,
  "dept_type": 3,
  "dept_name": "市场部",
  "dept_status": 1
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "创建部门成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.post('/api/v1/depts', {
  parent_id: 1,
  dept_type: 3,
  dept_name: '市场部',
  dept_status: 1
});

if (response.data.code === 0) {
  console.log('创建成功');
} else {
  console.error('创建失败:', response.data.msg);
}
```

---

### 3. 根据id查询部门

**接口信息**
- **路径**：`GET /api/v1/depts/info`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 部门ID |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "parent_id": 0,
    "dept_type": 1,
    "dept_name": "总公司",
    "dept_status": 1,
    "create_time": "2024-01-15T10:00:00Z",
    "children": null
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/depts/info', {
  params: { id: 1 }
});

if (response.data.code === 0) {
  const deptInfo = response.data.data;
  console.log('部门详情:', deptInfo);
}
```

---

### 4. 修改部门

**接口信息**
- **路径**：`PUT /api/v1/depts`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 部门ID |
| parent_id | uint | 是 | 父部门ID（顶级部门为0） |
| dept_type | uint | 是 | 部门类型：1-公司，2-中心，3-部门 |
| dept_name | string | 是 | 部门名称 |
| dept_status | int | 是 | 部门状态：1-正常，2-停用 |

**请求示例**
```json
{
  "id": 1,
  "parent_id": 0,
  "dept_type": 1,
  "dept_name": "集团公司",
  "dept_status": 1
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改部门成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/depts', {
  id: 1,
  parent_id: 0,
  dept_type: 1,
  dept_name: '集团公司',
  dept_status: 1
});

if (response.data.code === 0) {
  console.log('修改成功');
}
```

---

### 5. 删除部门

**接口信息**
- **路径**：`DELETE /api/v1/depts/{id}`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 部门ID（路径参数） |

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "删除部门成功"
}
```

**说明**：如果部门下有子部门或用户，则不能删除。

**前端调用示例**
```javascript
// 使用 Axios
const deptId = 1;
const response = await axios.delete(`/api/v1/depts/${deptId}`);

if (response.data.code === 0) {
  console.log('删除成功');
} else {
  console.error('删除失败:', response.data.msg);
  // 可能原因：部门下有子部门或用户
}
```

---

### 6. 获取部门下拉列表

**接口信息**
- **路径**：`GET /api/v1/depts/select`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**：无

**响应数据**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "parent_id": 0,
      "label": "总公司"
    },
    {
      "id": 2,
      "parent_id": 1,
      "label": "技术中心"
    }
  ],
  "msg": "成功"
}
```

**说明**：此接口只返回状态为正常（dept_status = 1）的部门，用于下拉选择框。返回的是 `DeptVo` 格式，包含 `id`、`parent_id` 和 `label` 字段。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/depts/select');

if (response.data.code === 0) {
  const deptList = response.data.data;
  // 填充下拉选择框
  const select = document.getElementById('dept-select');
  deptList.forEach(dept => {
    const option = document.createElement('option');
    option.value = dept.id;
    option.textContent = dept.label; // 使用 label 字段
    select.appendChild(option);
  });
}
```

---

### 7. 获取部门下的用户

**接口信息**
- **路径**：`GET /api/v1/depts/users`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| dept_id | int | 是 | 部门ID |

**响应数据**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "post_id": 1,
      "dept_id": 2,
      "username": "zhangsan",
      "nickname": "张三",
      "status": 1,
      "icon": "",
      "email": "zhangsan@example.com",
      "phone": "13800138000",
      "note": "",
      "create_time": "2024-01-15T10:00:00Z"
    },
    {
      "id": 2,
      "post_id": 2,
      "dept_id": 2,
      "username": "lisi",
      "nickname": "李四",
      "status": 1,
      "icon": "",
      "email": "lisi@example.com",
      "phone": "13800138001",
      "note": "",
      "create_time": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**说明**：返回指定部门下的所有用户列表。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/depts/users', {
  params: { dept_id: 2 }
});

if (response.data.code === 0) {
  const users = response.data.data;
  console.log('部门用户列表:', users);
  // 可以用于展示部门成员
}
```

**完整示例：部门管理流程**
```javascript
// 1. 获取部门树形列表
async function getDeptTree() {
  const response = await axios.get('/api/v1/depts');
  return response.data.data;
}

// 2. 创建部门
async function createDept(deptData) {
  const response = await axios.post('/api/v1/depts', deptData);
  return response.data;
}

// 3. 获取部门下的用户
async function getDeptUsers(deptId) {
  const response = await axios.get('/api/v1/depts/users', {
    params: { dept_id: deptId }
  });
  return response.data.data;
}

// 使用示例
async function handleDeptManagement() {
  try {
    // 获取部门树
    const deptTree = await getDeptTree();
    console.log('部门树:', deptTree);
    
    // 创建新部门
    const newDept = await createDept({
      parent_id: 1,
      dept_type: 3,
      dept_name: '新部门',
      dept_status: 1
    });
    
    if (newDept.code === 0) {
      console.log('部门创建成功');
      
      // 获取该部门下的用户
      const users = await getDeptUsers(1);
      console.log('部门用户:', users);
    }
  } catch (error) {
    console.error('操作失败:', error);
  }
}
```

---

## 菜单管理接口（需要鉴权）

### 1. 分页获取菜单列表

**接口信息**
- **路径**：`GET /api/v1/menus`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码，默认1 |
| limit | int | 否 | 每页数量，默认10 |
| key | string | 否 | 搜索关键字（菜单名称、权限值、URL） |
| sort | string | 否 | 排序字段，默认"sort ASC, create_time DESC" |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "parent_id": 0,
        "menu_name": "系统管理",
        "icon": "system",
        "value": "system",
        "menu_type": 1,
        "url": "/system",
        "menu_status": 2,
        "sort": 1,
        "create_time": "2024-01-15T10:00:00Z",
        "children": []
      }
    ],
    "total": 1
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/menus', {
  params: {
    page: 1,
    limit: 10,
    key: '系统'
  }
});

if (response.data.code === 0) {
  const { list, total } = response.data.data;
  console.log('菜单列表:', list);
  console.log('总数:', total);
}
```

---

### 2. 创建菜单

**接口信息**
- **路径**：`POST /api/v1/menus`
- **方法**：POST
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| parent_id | uint | 是 | 父菜单id（顶级菜单为0） |
| menu_name | string | 是 | 菜单名称 |
| icon | string | 否 | 菜单图标 |
| value | string | 否 | 权限值 |
| menu_type | uint | 是 | 菜单类型：1->目录；2->菜单；3->按钮 |
| url | string | 否 | 菜单url |
| menu_status | uint | 是 | 启用状态：1->禁用；2->启用 |
| sort | uint | 否 | 排序 |

**请求示例**
```json
{
  "parent_id": 0,
  "menu_name": "系统管理",
  "icon": "system",
  "value": "system",
  "menu_type": 1,
  "url": "/system",
  "menu_status": 2,
  "sort": 1
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "创建菜单成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.post('/api/v1/menus', {
  parent_id: 0,
  menu_name: '系统管理',
  icon: 'system',
  value: 'system',
  menu_type: 1,
  url: '/system',
  menu_status: 2,
  sort: 1
});

if (response.data.code === 0) {
  console.log('创建成功');
} else {
  console.error('创建失败:', response.data.msg);
}
```

---

### 3. 根据id查询菜单

**接口信息**
- **路径**：`GET /api/v1/menus/info`
- **方法**：GET
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 菜单ID |

**响应数据**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "parent_id": 0,
    "menu_name": "系统管理",
    "icon": "system",
    "value": "system",
    "menu_type": 1,
    "url": "/system",
    "menu_status": 2,
    "sort": 1,
    "create_time": "2024-01-15T10:00:00Z",
    "children": null
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.get('/api/v1/menus/info', {
  params: { id: 1 }
});

if (response.data.code === 0) {
  const menuInfo = response.data.data;
  console.log('菜单详情:', menuInfo);
}
```

---

### 4. 修改菜单

**接口信息**
- **路径**：`PUT /api/v1/menus`
- **方法**：PUT
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 菜单ID |
| parent_id | uint | 是 | 父菜单id（顶级菜单为0） |
| menu_name | string | 是 | 菜单名称 |
| icon | string | 否 | 菜单图标 |
| value | string | 否 | 权限值 |
| menu_type | uint | 是 | 菜单类型：1->目录；2->菜单；3->按钮 |
| url | string | 否 | 菜单url |
| menu_status | uint | 是 | 启用状态：1->禁用；2->启用 |
| sort | uint | 否 | 排序 |

**请求示例**
```json
{
  "id": 1,
  "parent_id": 0,
  "menu_name": "系统管理",
  "icon": "system",
  "value": "system",
  "menu_type": 1,
  "url": "/system",
  "menu_status": 2,
  "sort": 1
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "修改菜单成功"
}
```

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.put('/api/v1/menus', {
  id: 1,
  parent_id: 0,
  menu_name: '系统管理',
  icon: 'system',
  value: 'system',
  menu_type: 1,
  url: '/system',
  menu_status: 2,
  sort: 1
});

if (response.data.code === 0) {
  console.log('修改成功');
}
```

---

### 5. 删除菜单

**接口信息**
- **路径**：`DELETE /api/v1/menus/{id}`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：无需

**请求参数**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 菜单ID（路径参数） |

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "删除菜单成功"
}
```

**说明**：如果菜单下有子菜单，则不能删除。

**前端调用示例**
```javascript
// 使用 Axios
const menuId = 1;
const response = await axios.delete(`/api/v1/menus/${menuId}`);

if (response.data.code === 0) {
  console.log('删除成功');
} else {
  console.error('删除失败:', response.data.msg);
  // 可能原因：菜单下有子菜单
}
```

---

### 6. 批量删除菜单

**接口信息**
- **路径**：`DELETE /api/v1/menus/batch`
- **方法**：DELETE
- **鉴权**：需要鉴权
- **Content-Type**：`application/json`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ids | array | 是 | 菜单ID列表 |

**请求示例**
```json
{
  "ids": [1, 2, 3]
}
```

**响应数据**
```json
{
  "code": 0,
  "data": null,
  "msg": "批量删除菜单成功"
}
```

**说明**：如果选中的菜单下有子菜单，则不能删除。

**前端调用示例**
```javascript
// 使用 Axios
const response = await axios.delete('/api/v1/menus/batch', {
  data: {
    ids: [1, 2, 3]
  }
});

if (response.data.code === 0) {
  console.log('批量删除成功');
} else {
  console.error('批量删除失败:', response.data.msg);
  // 可能原因：选中的菜单下有子菜单
}
```

---

## 文件上传接口（需要鉴权）

### 1. 上传图片

**接口信息**
- **路径**：`POST /api/v1/upload/image`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`multipart/form-data`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| file | File | 是 | 图片文件（通过 FormData 上传） |

**支持的文件格式**
- jpg, jpeg, png, gif, bmp, webp, svg, ico

**文件大小限制**
- 默认最大 10MB（可在配置文件中调整）

**成功响应**
```json
{
  "code": 0,
  "data": {
    "url": "/uploads/2025/12/12/1733980800_123456.jpg",
    "path": "2025/12/12/1733980800_123456.jpg",
    "filename": "1733980800_123456.jpg",
    "size": 102400,
    "ext": "jpg"
  },
  "msg": "成功"
}
```

**响应字段说明**
- `url` (string): 文件访问URL，可直接用于 `<img>` 标签的 `src` 属性
- `path` (string): 文件存储的相对路径
- `filename` (string): 保存后的文件名（自动生成，避免冲突）
- `size` (number): 文件大小（字节）
- `ext` (string): 文件扩展名

**错误响应示例**
```json
{
  "code": 7,
  "data": {},
  "msg": "文件大小超过限制，最大允许 10 MB"
}
```

**常见错误消息**
- `"请选择要上传的文件"` - 未选择文件
- `"文件大小超过限制，最大允许 X MB"` - 文件过大
- `"不支持的文件类型，允许的类型：jpg, jpeg, png, gif, bmp, webp, svg, ico"` - 文件类型不支持
- `"创建上传目录失败"` - 服务器存储目录创建失败
- `"保存文件失败"` - 文件保存到服务器失败

**前端调用示例**

**使用 Fetch API**
```javascript
// 基础用法
async function uploadImage(file) {
  try {
    const token = localStorage.getItem('token')
    
    // 创建 FormData
    const formData = new FormData()
    formData.append('file', file)
    
    // 发送请求
    const response = await fetch('/api/v1/upload/image', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
        // 注意：不要设置 Content-Type，让浏览器自动设置（包含 boundary）
      },
      body: formData
    })
    
    if (!response.ok) {
      throw new Error(`HTTP错误: ${response.status}`)
    }
    
    const data = await response.json()
    
    if (data.code === 0) {
      console.log('上传成功:', data.data.url)
      return data.data
    } else {
      throw new Error(data.msg || '上传失败')
    }
  } catch (error) {
    console.error('上传失败:', error)
    throw error
  }
}

// 使用示例：处理文件选择
const fileInput = document.getElementById('file-input')
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    const result = await uploadImage(file)
    // 显示上传的图片
    const img = document.getElementById('preview-img')
    img.src = result.url
    console.log('图片URL:', result.url)
  } catch (error) {
    alert('上传失败: ' + error.message)
  }
})
```

**使用 Axios**
```javascript
// 基础用法
async function uploadImage(file) {
  try {
    const token = localStorage.getItem('token')
    
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await axios.post('/api/v1/upload/image', formData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      }
    })
    
    if (response.data.code === 0) {
      console.log('上传成功:', response.data.data.url)
      return response.data.data
    } else {
      throw new Error(response.data.msg || '上传失败')
    }
  } catch (error) {
    console.error('上传失败:', error)
    throw error
  }
}

// 使用示例
const fileInput = document.getElementById('file-input')
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    const result = await uploadImage(file)
    document.getElementById('preview-img').src = result.url
  } catch (error) {
    alert('上传失败: ' + error.message)
  }
})
```

**React 组件示例**
```jsx
import { useState } from 'react'

function ImageUpload() {
  const [imageUrl, setImageUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    
    // 验证文件类型
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml', 'image/x-icon']
    if (!allowedTypes.includes(file.type)) {
      setError('不支持的文件类型，仅支持 jpg、jpeg、png、gif、bmp、webp、svg、ico 格式')
      return
    }
    
    // 验证文件大小（10MB）
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      setError(`文件大小超过限制，最大允许 10MB，当前文件大小: ${(file.size / 1024 / 1024).toFixed(2)}MB`)
      return
    }
    
    setUploading(true)
    setError('')
    
    try {
      const token = localStorage.getItem('token')
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await fetch('/api/v1/upload/image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      })
      
      if (!response.ok) {
        throw new Error(`HTTP错误: ${response.status}`)
      }
      
      const data = await response.json()
      
      if (data.code === 0) {
        setImageUrl(data.data.url)
        console.log('上传成功:', data.data)
      } else {
        throw new Error(data.msg || '上传失败')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '上传失败')
    } finally {
      setUploading(false)
    }
  }
  
  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
      />
      {uploading && <p>上传中...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {imageUrl && (
        <div>
          <p>上传成功！</p>
          <img src={imageUrl} alt="上传的图片" style={{ maxWidth: '300px' }} />
          <p>图片URL: {imageUrl}</p>
        </div>
      )}
    </div>
  )
}

export default ImageUpload
```

**Vue 组件示例**
```vue
<template>
  <div>
    <input
      type="file"
      accept="image/*"
      @change="handleFileChange"
      :disabled="uploading"
    />
    <p v-if="uploading">上传中...</p>
    <p v-if="error" style="color: red">{{ error }}</p>
    <div v-if="imageUrl">
      <p>上传成功！</p>
      <img :src="imageUrl" alt="上传的图片" style="max-width: 300px" />
      <p>图片URL: {{ imageUrl }}</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      imageUrl: '',
      uploading: false,
      error: ''
    }
  },
  methods: {
    async handleFileChange(e) {
      const file = e.target.files?.[0]
      if (!file) return
      
      // 验证文件类型
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp', 'image/svg+xml', 'image/x-icon']
      if (!allowedTypes.includes(file.type)) {
        this.error = '不支持的文件类型'
        return
      }
      
      // 验证文件大小
      const maxSize = 10 * 1024 * 1024
      if (file.size > maxSize) {
        this.error = `文件大小超过限制，最大允许 10MB`
        return
      }
      
      this.uploading = true
      this.error = ''
      
      try {
        const token = localStorage.getItem('token')
        const formData = new FormData()
        formData.append('file', file)
        
        const response = await fetch('/api/v1/upload/image', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        })
        
        if (!response.ok) {
          throw new Error(`HTTP错误: ${response.status}`)
        }
        
        const data = await response.json()
        
        if (data.code === 0) {
          this.imageUrl = data.data.url
          console.log('上传成功:', data.data)
        } else {
          throw new Error(data.msg || '上传失败')
        }
      } catch (err) {
        this.error = err.message || '上传失败'
      } finally {
        this.uploading = false
      }
    }
  }
}
</script>
```

**完整示例：带预览和进度**
```javascript
// 带图片预览和上传进度的完整示例
class ImageUploader {
  constructor(options = {}) {
    this.maxSize = options.maxSize || 10 * 1024 * 1024 // 10MB
    this.allowedTypes = options.allowedTypes || [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif',
      'image/bmp', 'image/webp', 'image/svg+xml', 'image/x-icon'
    ]
  }
  
  // 验证文件
  validateFile(file) {
    if (!file) {
      return { valid: false, error: '请选择要上传的文件' }
    }
    
    if (!this.allowedTypes.includes(file.type)) {
      return { valid: false, error: '不支持的文件类型' }
    }
    
    if (file.size > this.maxSize) {
      return { valid: false, error: `文件大小超过限制，最大允许 ${this.maxSize / 1024 / 1024}MB` }
    }
    
    return { valid: true }
  }
  
  // 上传文件
  async upload(file, onProgress) {
    // 验证文件
    const validation = this.validateFile(file)
    if (!validation.valid) {
      throw new Error(validation.error)
    }
    
    const token = localStorage.getItem('token')
    const formData = new FormData()
    formData.append('file', file)
    
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      
      // 监听上传进度
      if (onProgress) {
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const percent = (e.loaded / e.total) * 100
            onProgress(percent)
          }
        })
      }
      
      // 监听完成
      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          try {
            const data = JSON.parse(xhr.responseText)
            if (data.code === 0) {
              resolve(data.data)
            } else {
              reject(new Error(data.msg || '上传失败'))
            }
          } catch (error) {
            reject(new Error('响应解析失败'))
          }
        } else {
          reject(new Error(`HTTP错误: ${xhr.status}`))
        }
      })
      
      // 监听错误
      xhr.addEventListener('error', () => {
        reject(new Error('网络错误'))
      })
      
      // 发送请求
      xhr.open('POST', '/api/v1/upload/image')
      xhr.setRequestHeader('Authorization', `Bearer ${token}`)
      xhr.send(formData)
    })
  }
}

// 使用示例
const uploader = new ImageUploader()

const fileInput = document.getElementById('file-input')
const progressBar = document.getElementById('progress-bar')
const previewImg = document.getElementById('preview-img')

fileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    // 显示预览
    const reader = new FileReader()
    reader.onload = (e) => {
      previewImg.src = e.target.result
    }
    reader.readAsDataURL(file)
    
    // 上传文件
    const result = await uploader.upload(file, (percent) => {
      progressBar.style.width = `${percent}%`
      progressBar.textContent = `${Math.round(percent)}%`
    })
    
    // 上传成功后，使用服务器返回的URL
    previewImg.src = result.url
    console.log('上传成功，图片URL:', result.url)
  } catch (error) {
    alert('上传失败: ' + error.message)
  }
})
```

**访问上传的文件**

上传成功后，可以通过返回的 `url` 字段直接访问文件：

```html
<!-- 直接使用返回的URL -->
<img src="/uploads/2025/12/12/1733980800_123456.jpg" alt="上传的图片" />
```

**注意事项**

1. **Content-Type**：使用 `FormData` 上传时，不要手动设置 `Content-Type` 请求头，浏览器会自动设置（包含 `boundary` 参数）
2. **文件验证**：建议在前端先进行文件类型和大小验证，提升用户体验
3. **错误处理**：务必处理上传失败的情况，给用户友好的提示
4. **Token 认证**：上传接口需要 Bearer Token 认证，确保在请求头中包含 `Authorization: Bearer <token>`
5. **文件存储**：文件按日期自动分类存储（格式：年/月/日），便于管理
6. **文件名**：系统会自动生成唯一文件名，避免文件名冲突

---

## 主机管理接口（需要鉴权）

### 1. 获取主机列表

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/all`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "hostName": "web-server-01",
      "groupId": 1,
      "groupName": "生产环境",
      "privateIp": "192.168.1.10",
      "publicIp": "10.0.0.10",
      "sshIp": "192.168.1.10",
      "sshName": "root",
      "sshKeyId": 1,
      "sshPort": 22,
      "remark": "Web服务器",
      "vendor": 1,
      "region": "cn-beijing",
      "instanceId": "i-1234567890",
      "name": "web-server-01",
      "os": "CentOS 7.9",
      "status": 1,
      "cpu": "4核",
      "memory": "8GB",
      "disk": "100GB",
      "billingType": "包年包月",
      "createTime": "2024-01-15T10:00:00Z",
      "expireTime": "2025-01-15T10:00:00Z",
      "updateTime": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostList() {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/all', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostList = response.data.data;
      return hostList;
    }
  } catch (error) {
    console.error('获取主机列表失败:', error);
  }
}
```

---

### 2. 分页获取主机列表

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 | 默认值 |
|------|------|------|------|--------|
| page | int | 否 | 页码 | 1 |
| limit | int | 否 | 每页数量 | 10 |
| key | string | 否 | 搜索关键字（主机名、IP等） | - |
| status | int | 否 | 状态：1-认证成功，2-未认证，3-认证失败 | - |
| sort | string | 否 | 排序字段 | create_time DESC |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "host_name": "web-server-01",
        "name": "web-server-01",
        "group_id": 1,
        "group_name": "生产环境",
        "private_ip": "192.168.1.10",
        "public_ip": "10.0.0.10",
        "ssh_ip": "192.168.1.10",
        "ssh_name": "root",
        "ssh_key_id": 1,
        "ssh_key_name": "默认SSH凭据",
        "ssh_port": 22,
        "remark": "Web服务器",
        "vendor": "自建",
        "region": "cn-beijing",
        "instance_id": "i-1234567890",
        "os": "CentOS 7.9",
        "status": 1,
        "cpu": "4核",
        "memory": "8GB",
        "disk": "100GB",
        "billing_type": "包年包月",
        "create_time": "2024-01-15T10:00:00Z",
        "expire_time": "2025-01-15T10:00:00Z",
        "update_time": "2024-01-15T10:00:00Z"
      }
    ],
    "count": 100
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostListWithPage(page = 1, limit = 10, keyword = '', status = 0) {
  try {
    const params = {
      page: page,
      limit: limit
    };
    
    if (keyword) {
      params.key = keyword;
    }
    if (status > 0) {
      params.status = status;
    }
    
    const response = await axios.get('/api/v1/cmdb/hosts', {
      params: params,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { list, count } = response.data.data;
      return { list, count };
    }
  } catch (error) {
    console.error('获取主机列表失败:', error);
  }
}
```

---

### 3. 根据ID获取主机

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/info`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 主机ID |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "host_name": "web-server-01",
    "name": "web-server-01",
    "group_id": 1,
    "group_name": "生产环境",
    "private_ip": "192.168.1.10",
    "public_ip": "10.0.0.10",
    "ssh_ip": "192.168.1.10",
    "ssh_name": "root",
    "ssh_key_id": 1,
    "ssh_key_name": "默认SSH凭据",
    "ssh_port": 22,
    "remark": "Web服务器",
    "vendor": "自建",
    "region": "cn-beijing",
    "instance_id": "i-1234567890",
    "os": "CentOS 7.9",
    "status": 1,
    "cpu": "4核",
    "memory": "8GB",
    "disk": "100GB",
    "billing_type": "包年包月",
    "create_time": "2024-01-15T10:00:00Z",
    "expire_time": "2025-01-15T10:00:00Z",
    "update_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostInfo(hostId) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/info', {
      params: { id: hostId },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostInfo = response.data.data;
      return hostInfo;
    }
  } catch (error) {
    console.error('获取主机详情失败:', error);
  }
}
```

---

### 4. 根据名称获取主机

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/name`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 主机名称 |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "host_name": "web-server-01",
    "name": "web-server-01",
    "group_id": 1,
    "group_name": "生产环境",
    "private_ip": "192.168.1.10",
    "public_ip": "10.0.0.10",
    "ssh_ip": "192.168.1.10",
    "ssh_name": "root",
    "ssh_key_id": 1,
    "ssh_key_name": "默认SSH凭据",
    "ssh_port": 22,
    "remark": "Web服务器",
    "vendor": "自建",
    "region": "cn-beijing",
    "instance_id": "i-1234567890",
    "os": "CentOS 7.9",
    "status": 1,
    "cpu": "4核",
    "memory": "8GB",
    "disk": "100GB",
    "billing_type": "包年包月",
    "create_time": "2024-01-15T10:00:00Z",
    "expire_time": "2025-01-15T10:00:00Z",
    "update_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostByName(name) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/name', {
      params: { name: name },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostInfo = response.data.data;
      return hostInfo;
    }
  } catch (error) {
    console.error('获取主机信息失败:', error);
  }
}
```

---

### 5. 根据IP查询主机（单条）

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/ip`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ip | string | 是 | IP地址（支持内网IP、公网IP、SSH IP） |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "host_name": "web-server-01",
    "name": "web-server-01",
    "group_id": 1,
    "group_name": "生产环境",
    "private_ip": "192.168.1.10",
    "public_ip": "10.0.0.10",
    "ssh_ip": "192.168.1.10",
    "ssh_name": "root",
    "ssh_key_id": 1,
    "ssh_key_name": "默认SSH凭据",
    "ssh_port": 22,
    "remark": "Web服务器",
    "vendor": "自建",
    "region": "cn-beijing",
    "instance_id": "i-1234567890",
    "os": "CentOS 7.9",
    "status": 1,
    "cpu": "4核",
    "memory": "8GB",
    "disk": "100GB",
    "billing_type": "包年包月",
    "create_time": "2024-01-15T10:00:00Z",
    "expire_time": "2025-01-15T10:00:00Z",
    "update_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostByIP(ip) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/ip', {
      params: { ip: ip },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostInfo = response.data.data;
      return hostInfo;
    }
  } catch (error) {
    console.error('获取主机信息失败:', error);
  }
}
```

---

### 6. 根据实例ID查询主机

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/instance`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| instance_id | string | 是 | 云服务器实例ID |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "host_name": "web-server-01",
    "name": "web-server-01",
    "group_id": 1,
    "group_name": "生产环境",
    "private_ip": "192.168.1.10",
    "public_ip": "10.0.0.10",
    "ssh_ip": "192.168.1.10",
    "ssh_name": "root",
    "ssh_key_id": 1,
    "ssh_key_name": "默认SSH凭据",
    "ssh_port": 22,
    "remark": "Web服务器",
    "vendor": "自建",
    "region": "cn-beijing",
    "instance_id": "i-1234567890",
    "os": "CentOS 7.9",
    "status": 1,
    "cpu": "4核",
    "memory": "8GB",
    "disk": "100GB",
    "billing_type": "包年包月",
    "create_time": "2024-01-15T10:00:00Z",
    "expire_time": "2025-01-15T10:00:00Z",
    "update_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostByInstanceID(instanceID) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/instance', {
      params: { instance_id: instanceID },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostInfo = response.data.data;
      return hostInfo;
    }
  } catch (error) {
    console.error('获取主机信息失败:', error);
  }
}
```

---

### 7. 创建主机

**接口信息**
- **路径**：`POST /api/v1/cmdb/hosts`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**说明**：仅需提供必要连接信息，其他信息将通过SSH连接自动获取

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| host_name | string | 是 | 主机名称（唯一标识） |
| group_id | uint | 是 | 主机分组ID |
| ssh_name | string | 是 | SSH登录用户名 |
| ssh_ip | string | 是 | SSH连接IP（公网或私网IP） |
| ssh_port | int | 否 | SSH端口（默认22） |
| ssh_key_id | uint | 是 | SSH凭据ID（从account_auth表获取） |
| remark | string | 否 | 备注信息（可选） |

**请求示例**
```json
{
  "host_name": "web-server-01",
  "group_id": 1,
  "ssh_name": "root",
  "ssh_ip": "192.168.1.10",
  "ssh_port": 22,
  "ssh_key_id": 1,
  "remark": "Web服务器"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "创建主机成功"
}
```

**前端调用示例**
```javascript
async function createHost(hostData) {
  try {
    const response = await axios.post('/api/v1/cmdb/hosts', hostData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('创建主机成功');
      loadHostList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('创建主机失败:', error);
  }
}
```

---

### 8. 更新主机

**接口信息**
- **路径**：`PUT /api/v1/cmdb/hosts`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**说明**：仅需提供必要连接信息

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 主机ID |
| host_name | string | 是 | 主机名称（唯一标识） |
| group_id | uint | 是 | 主机分组ID |
| ssh_ip | string | 是 | SSH连接IP（公网或私网IP） |
| ssh_name | string | 是 | SSH登录用户名 |
| ssh_key_id | uint | 是 | SSH凭据ID（从account_auth表获取） |
| ssh_port | int | 否 | SSH端口（默认22） |
| vendor | int | 否 | 厂商类型：1->自建,2->阿里云,3->腾讯云 |
| remark | string | 否 | 备注信息（可选） |

**请求示例**
```json
{
  "id": 1,
  "host_name": "web-server-01",
  "group_id": 1,
  "ssh_ip": "192.168.1.10",
  "ssh_name": "root",
  "ssh_key_id": 1,
  "ssh_port": 22,
  "vendor": 1,
  "remark": "Web服务器"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改主机成功"
}
```

**前端调用示例**
```javascript
async function updateHost(hostData) {
  try {
    const response = await axios.put('/api/v1/cmdb/hosts', hostData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('更新主机成功');
      loadHostList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('更新主机失败:', error);
  }
}
```

---

### 9. 删除主机

**接口信息**
- **路径**：`DELETE /api/v1/cmdb/hosts/:id`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 主机ID |

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "删除主机成功"
}
```

**前端调用示例**
```javascript
async function deleteHost(id) {
  if (!confirm('确定要删除该主机吗？')) {
    return;
  }
  
  try {
    const response = await axios.delete(`/api/v1/cmdb/hosts/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('删除成功');
      loadHostList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('删除主机失败:', error);
  }
}
```

---

### 10. 根据分组ID获取主机列表

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/group`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| group_id | int | 是 | 业务分组ID |

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "hostName": "web-server-01",
      "groupId": 1,
      "groupName": "生产环境",
      "privateIp": "192.168.1.10",
      "publicIp": "10.0.0.10",
      "sshIp": "192.168.1.10",
      "sshName": "root",
      "sshKeyId": 1,
      "sshPort": 22,
      "remark": "Web服务器",
      "vendor": 1,
      "region": "cn-beijing",
      "instanceId": "i-1234567890",
      "name": "web-server-01",
      "os": "CentOS 7.9",
      "status": 1,
      "cpu": "4核",
      "memory": "8GB",
      "disk": "100GB",
      "billingType": "包年包月",
      "createTime": "2024-01-15T10:00:00Z",
      "expireTime": "2025-01-15T10:00:00Z",
      "updateTime": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostsByGroupId(groupId) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/group', {
      params: { group_id: groupId },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostList = response.data.data;
      return hostList;
    }
  } catch (error) {
    console.error('获取主机列表失败:', error);
  }
}
```

---

### 11. 根据主机名称模糊查询

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/search/name`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 主机名称（支持模糊匹配） |

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "hostName": "web-server-01",
      "groupId": 1,
      "groupName": "生产环境",
      "privateIp": "192.168.1.10",
      "publicIp": "10.0.0.10",
      "sshIp": "192.168.1.10",
      "sshName": "root",
      "sshKeyId": 1,
      "sshPort": 22,
      "remark": "Web服务器",
      "vendor": 1,
      "region": "cn-beijing",
      "instanceId": "i-1234567890",
      "name": "web-server-01",
      "os": "CentOS 7.9",
      "status": 1,
      "cpu": "4核",
      "memory": "8GB",
      "disk": "100GB",
      "billingType": "包年包月",
      "createTime": "2024-01-15T10:00:00Z",
      "expireTime": "2025-01-15T10:00:00Z",
      "updateTime": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostsByNameLike(name) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/search/name', {
      params: { name: name },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostList = response.data.data;
      return hostList;
    }
  } catch (error) {
    console.error('查询主机失败:', error);
  }
}
```

---

### 12. 根据IP查询（列表）

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/search/ip`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| ip | string | 是 | IP地址（支持内网IP、公网IP、SSH IP） |

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "hostName": "web-server-01",
      "groupId": 1,
      "groupName": "生产环境",
      "privateIp": "192.168.1.10",
      "publicIp": "10.0.0.10",
      "sshIp": "192.168.1.10",
      "sshName": "root",
      "sshKeyId": 1,
      "sshPort": 22,
      "remark": "Web服务器",
      "vendor": 1,
      "region": "cn-beijing",
      "instanceId": "i-1234567890",
      "name": "web-server-01",
      "os": "CentOS 7.9",
      "status": 1,
      "cpu": "4核",
      "memory": "8GB",
      "disk": "100GB",
      "billingType": "包年包月",
      "createTime": "2024-01-15T10:00:00Z",
      "expireTime": "2025-01-15T10:00:00Z",
      "updateTime": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostsByIP(ip) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/search/ip', {
      params: { ip: ip },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostList = response.data.data;
      return hostList;
    }
  } catch (error) {
    console.error('查询主机失败:', error);
  }
}
```

---

### 13. 根据状态查询

**接口信息**
- **路径**：`GET /api/v1/cmdb/hosts/status`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| status | int | 是 | 状态：1-认证成功，2-未认证，3-认证失败 |

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "hostName": "web-server-01",
      "groupId": 1,
      "groupName": "生产环境",
      "privateIp": "192.168.1.10",
      "publicIp": "10.0.0.10",
      "sshIp": "192.168.1.10",
      "sshName": "root",
      "sshKeyId": 1,
      "sshPort": 22,
      "remark": "Web服务器",
      "vendor": 1,
      "region": "cn-beijing",
      "instanceId": "i-1234567890",
      "name": "web-server-01",
      "os": "CentOS 7.9",
      "status": 1,
      "cpu": "4核",
      "memory": "8GB",
      "disk": "100GB",
      "billingType": "包年包月",
      "createTime": "2024-01-15T10:00:00Z",
      "expireTime": "2025-01-15T10:00:00Z",
      "updateTime": "2024-01-15T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getHostsByStatus(status) {
  try {
    const response = await axios.get('/api/v1/cmdb/hosts/status', {
      params: { status: status },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const hostList = response.data.data;
      return hostList;
    }
  } catch (error) {
    console.error('查询主机失败:', error);
  }
}

// 使用示例：查询认证成功的主机
getHostsByStatus(1);

// 使用示例：查询未认证的主机
getHostsByStatus(2);

// 使用示例：查询认证失败的主机
getHostsByStatus(3);
```

---

### 14. 从Excel导入主机

**接口信息**
- **路径**：`POST /api/v1/cmdb/hosts/import`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`multipart/form-data`

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| file | File | 是 | Excel文件（.xlsx或.xls格式） |

**Excel文件格式说明**
Excel文件第一行为表头，从第二行开始为数据。列顺序如下：
1. 名称 (hostName) - 必填
2. 分组ID (groupId) - 必填
3. 私网IP (privateIp) - 可选
4. 公网IP (publicIp) - 可选
5. SSH连接IP (sshIp) - 必填
6. SSH用户名 (sshName) - 可选
7. SSH端口 (sshPort) - 可选，默认22
8. SSH凭据ID (sshKeyId) - 可选
9. 备注 (remark) - 可选
10. 供应商 (vendor) - 可选，1->自建,2->阿里云,3->腾讯云
11. 区域 (region) - 可选
12. 实例ID (instanceId) - 可选
13. ecs主机名称 (name) - 必填
14. 状态 (status) - 可选，1->认证成功,2->未认证,3->认证失败，默认2
15. 操作系统 (os) - 可选
16. CPU信息 (cpu) - 可选
17. 内存信息 (memory) - 可选
18. 磁盘信息 (disk) - 可选
19. 到期时间 (expireTime) - 可选，格式：2006-01-02 15:04:05 或 2006-01-02
20. 计费方式 (billingType) - 可选

**成功响应**
```json
{
  "code": 0,
  "data": {
    "successCount": 10,
    "totalCount": 12,
    "failedCount": 2
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function importHostsFromExcel(file) {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await axios.post('/api/v1/cmdb/hosts/import', formData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    
    if (response.data.code === 0) {
      const { successCount, totalCount, failedCount } = response.data.data;
      alert(`导入完成，成功${successCount}条，失败${failedCount}条`);
      loadHostList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('导入主机失败:', error);
    alert('导入主机失败');
  }
}

// 使用示例
const fileInput = document.getElementById('excel-file-input');
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (file) {
    await importHostsFromExcel(file);
  }
});
```

---

### 15. 同步主机基本信息

**接口信息**
- **路径**：`POST /api/v1/cmdb/hosts/:id/sync`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**请求参数**
- **Path参数**：`id` (int) 主机ID
- **Body参数**：
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| hostName | string | 否 | 名称 |
| name | string | 否 | ecs主机名称 |
| os | string | 否 | 操作系统 |
| cpu | string | 否 | CPU信息 |
| memory | string | 否 | 内存信息 |
| disk | string | 否 | 磁盘信息 |
| privateIp | string | 否 | 私网IP |
| publicIp | string | 否 | 公网IP |

**请求示例**
```json
{
  "hostName": "web-server-01-updated",
  "name": "web-server-01-updated",
  "os": "CentOS 8.0",
  "cpu": "8核",
  "memory": "16GB",
  "disk": "200GB",
  "privateIp": "192.168.1.11",
  "publicIp": "10.0.0.11"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "同步主机基本信息成功"
}
```

**前端调用示例**
```javascript
async function syncHostBasicInfo(hostId, basicInfo) {
  try {
    const response = await axios.post(`/api/v1/cmdb/hosts/${hostId}/sync`, basicInfo, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('同步主机基本信息成功');
      loadHostList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('同步主机基本信息失败:', error);
  }
}

// 使用示例
syncHostBasicInfo(1, {
  hostName: 'web-server-01-updated',
  name: 'web-server-01-updated',
  os: 'CentOS 8.0',
  cpu: '8核',
  memory: '16GB',
  disk: '200GB',
  privateIp: '192.168.1.11',
  publicIp: '10.0.0.11'
});
```

---

## 资产分组管理接口（需要鉴权）

### 1. 查询所有资产分组

**接口信息**
- **路径**：`GET /api/v1/cmdb/business-groups`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "name": "生产环境",
      "code": "prod",
      "parent_id": 0,
      "sort": 1,
      "status": 1,
      "description": "生产环境分组",
      "create_time": "2024-01-15T10:00:00Z",
      "children": [
        {
          "id": 2,
          "name": "Web服务",
          "code": "prod-web",
          "parent_id": 1,
          "sort": 1,
          "status": 1,
          "description": "Web服务分组",
          "create_time": "2024-01-15T10:00:00Z",
          "children": []
        }
      ]
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getBusinessGroupList() {
  try {
    const response = await axios.get('/api/v1/cmdb/business-groups', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const groupList = response.data.data;
      return groupList;
    }
  } catch (error) {
    console.error('获取资产分组列表失败:', error);
  }
}
```

---

### 2. 查询所有资产分组及关联主机

**接口信息**
- **路径**：`GET /api/v1/cmdb/business-groups/with-host-count`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "name": "生产环境",
      "code": "prod",
      "parent_id": 0,
      "sort": 1,
      "status": 1,
      "description": "生产环境分组",
      "create_time": "2024-01-15T10:00:00Z",
      "host_count": 15,
      "children": [
        {
          "id": 2,
          "name": "Web服务",
          "code": "prod-web",
          "parent_id": 1,
          "sort": 1,
          "status": 1,
          "description": "Web服务分组",
          "create_time": "2024-01-15T10:00:00Z",
          "host_count": 5,
          "children": []
        }
      ]
    }
  ],
  "msg": "成功"
}
```

**说明**：`host_count` 字段包含当前分组及其所有子分组的主机数量总和。

**前端调用示例**
```javascript
async function getBusinessGroupListWithHostCount() {
  try {
    const response = await axios.get('/api/v1/cmdb/business-groups/with-host-count', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const groupList = response.data.data;
      return groupList;
    }
  } catch (error) {
    console.error('获取资产分组列表失败:', error);
  }
}
```

---

### 3. 根据名称查询资产分组

**接口信息**
- **路径**：`GET /api/v1/cmdb/business-groups/name`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 分组名称（模糊匹配） |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "name": "生产环境",
    "code": "prod",
    "parent_id": 0,
    "sort": 1,
    "status": 1,
    "description": "生产环境分组",
    "create_time": "2024-01-15T10:00:00Z"
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getBusinessGroupByName(name) {
  try {
    const response = await axios.get('/api/v1/cmdb/business-groups/name', {
      params: { name },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const group = response.data.data;
      return group;
    }
  } catch (error) {
    console.error('查询资产分组失败:', error);
  }
}
```

---

### 4. 新增资产分组

**接口信息**
- **路径**：`POST /api/v1/cmdb/business-groups`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：application/json

**请求参数（Body）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | string | 是 | 分组名称 |
| code | string | 否 | 分组编码（唯一） |
| parent_id | int | 否 | 父级ID，0表示顶级分组，默认0 |
| sort | int | 否 | 排序，默认0 |
| status | int | 否 | 状态：1-启用，2-禁用，默认1 |
| description | string | 否 | 描述 |

**请求示例**
```json
{
  "name": "测试环境",
  "code": "test",
  "parent_id": 0,
  "sort": 2,
  "status": 1,
  "description": "测试环境分组"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": null,
  "msg": "创建分组成功"
}
```

**前端调用示例**
```javascript
async function createBusinessGroup(groupData) {
  try {
    const response = await axios.post('/api/v1/cmdb/business-groups', groupData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data.code === 0) {
      console.log('创建成功');
      return true;
    } else {
      console.error('创建失败:', response.data.msg);
      return false;
    }
  } catch (error) {
    console.error('创建资产分组失败:', error);
    return false;
  }
}

// 使用示例
createBusinessGroup({
  name: '测试环境',
  code: 'test',
  parent_id: 0,
  sort: 2,
  status: 1,
  description: '测试环境分组'
});
```

---

### 5. 更新资产分组

**接口信息**
- **路径**：`PUT /api/v1/cmdb/business-groups`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：application/json

**请求参数（Body）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 分组ID |
| name | string | 是 | 分组名称 |
| code | string | 否 | 分组编码（唯一） |
| parent_id | int | 否 | 父级ID，0表示顶级分组 |
| sort | int | 否 | 排序 |
| status | int | 否 | 状态：1-启用，2-禁用 |
| description | string | 否 | 描述 |

**请求示例**
```json
{
  "id": 1,
  "name": "生产环境（更新）",
  "code": "prod",
  "parent_id": 0,
  "sort": 1,
  "status": 1,
  "description": "生产环境分组（已更新）"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": null,
  "msg": "更新分组成功"
}
```

**前端调用示例**
```javascript
async function updateBusinessGroup(groupData) {
  try {
    const response = await axios.put('/api/v1/cmdb/business-groups', groupData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (response.data.code === 0) {
      console.log('更新成功');
      return true;
    } else {
      console.error('更新失败:', response.data.msg);
      return false;
    }
  } catch (error) {
    console.error('更新资产分组失败:', error);
    return false;
  }
}

// 使用示例
updateBusinessGroup({
  id: 1,
  name: '生产环境（更新）',
  code: 'prod',
  parent_id: 0,
  sort: 1,
  status: 1,
  description: '生产环境分组（已更新）'
});
```

---

### 6. 删除资产分组

**接口信息**
- **路径**：`DELETE /api/v1/cmdb/business-groups/{id}`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 分组ID |

**成功响应**
```json
{
  "code": 0,
  "data": null,
  "msg": "删除分组成功"
}
```

**失败响应**（存在子分组或关联主机）
```json
{
  "code": 7,
  "data": null,
  "msg": "删除分组失败，该分组下存在子分组或关联主机"
}
```

**前端调用示例**
```javascript
async function deleteBusinessGroup(id) {
  try {
    const response = await axios.delete(`/api/v1/cmdb/business-groups/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      console.log('删除成功');
      return true;
    } else {
      console.error('删除失败:', response.data.msg);
      return false;
    }
  } catch (error) {
    console.error('删除资产分组失败:', error);
    return false;
  }
}

// 使用示例
deleteBusinessGroup(1);
```

---

## 账号认证管理接口（需要鉴权）

### 数据模型说明

**AccountAuth 账号认证模型**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 否 | 账号ID（主键，创建时忽略） |
| alias | string | 是 | 凭证名称/别名（唯一） |
| host | string | 是 | IP地址或主机名 |
| port | int | 是 | 端口号（1-65535） |
| name | string | 是 | 用户名 |
| password | string | 条件必填 | 密码/密钥（明文接收，加密存储，type为1或2时必填，type为3时可为空） |
| type | int | 是 | 认证类型：1-密码认证，2-密钥认证，3-公钥认证 |
| remark | string | 否 | 备注信息 |
| create_time | string | 否 | 创建时间（ISO 8601格式） |
| update_time | string | 否 | 更新时间（ISO 8601格式） |

**认证类型说明**：
- **1 - 密码认证**：使用用户名和密码进行认证，password字段必填
- **2 - 密钥认证**：使用用户名和私钥进行认证，密钥内容存储在password字段，必填
- **3 - 公钥认证**：使用公钥进行认证，password字段可为空

**安全说明**：
- 所有密码/密钥在存储前都会使用 AES-256-GCM 加密
- 查询接口返回的数据中，password 字段会被隐藏（返回空字符串）
- 只有通过"解密密码"接口才能获取明文密码

---

### 1. 创建账号

**接口信息**
- **路径**：`POST /api/v1/config-center/account-auth`
- **方法**：POST
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**接口说明**：新增账号认证信息。密码/密钥会加密存储，公钥认证时密码可为空。

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| alias | string | 是 | 凭证名称/别名（唯一，不能重复） |
| host | string | 是 | IP地址或主机名 |
| port | int | 是 | 端口号（1-65535） |
| name | string | 是 | 用户名 |
| password | string | 条件必填 | 密码/密钥（type为1或2时必填，type为3时可为空） |
| type | int | 是 | 认证类型（1-密码认证，2-密钥认证，3-公钥认证） |
| remark | string | 否 | 备注信息 |

**请求示例**
```json
{
  "alias": "生产环境服务器",
  "host": "192.168.1.100",
  "port": 22,
  "name": "root",
  "password": "your_password_or_key",
  "type": 1,
  "remark": "生产环境主服务器"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "创建账号成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "创建账号失败: 凭证别名已存在"
}
```

**错误码说明**
| 错误信息 | 说明 |
|----------|------|
| 参数验证失败 | 必填字段缺失或格式不正确 |
| 认证类型无效 | type 必须是 1、2 或 3 |
| 密码认证和密钥认证需要提供密码或密钥 | type 为 1 或 2 时，password 不能为空 |
| 端口号必须在1-65535之间 | port 超出有效范围 |
| 凭证别名已存在 | alias 已存在，不能重复 |
| 密码加密失败 | 密码加密过程中出现错误 |
| 数据库保存失败 | 数据库操作失败 |

**前端调用示例**
```javascript
async function createAccountAuth(accountData) {
  try {
    const response = await axios.post('/api/v1/config-center/account-auth', accountData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('创建账号成功');
      loadAccountAuthList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('创建账号失败:', error);
  }
}
```

---

### 2. 查询账号详情

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth/info`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：通过账号 ID 查询账号详情，返回的密码字段为空（已隐藏）。

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 账号ID |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "alias": "生产环境服务器",
    "host": "192.168.1.100",
    "port": 22,
    "name": "root",
    "password": "",
    "type": 1,
    "remark": "生产环境主服务器",
    "create_time": "2025-12-14T10:00:00Z",
    "update_time": "2025-12-14T10:00:00Z"
  },
  "msg": "成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "账号不存在"
}
```

**前端调用示例**
```javascript
async function getAccountAuthInfo(accountId) {
  try {
    const response = await axios.get('/api/v1/config-center/account-auth/info', {
      params: { id: accountId },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const accountInfo = response.data.data;
      console.log('账号信息:', accountInfo);
      return accountInfo;
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('获取账号信息失败:', error);
  }
}
```

---

### 3. 分页获取账号列表

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：分页查询账号，支持关键字搜索。返回的密码字段为空（已隐藏）。每页最大数量限制为100。

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 | 默认值 |
|------|------|------|------|--------|
| page | int | 否 | 页码，从1开始 | 1 |
| limit | int | 否 | 每页数量，最大100 | 10 |
| key | string | 否 | 搜索关键字（别名、IP、用户名） | - |
| sort | string | 否 | 排序字段，如：created_at DESC | created_at DESC |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "list": [
      {
        "id": 1,
        "alias": "生产环境服务器",
        "host": "192.168.1.100",
        "port": 22,
        "name": "root",
        "password": "",
        "type": 1,
        "remark": "生产环境主服务器",
        "create_time": "2025-12-14T10:00:00Z",
        "update_time": "2025-12-14T10:00:00Z"
      }
    ],
    "count": 1
  },
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getAccountAuthList(page = 1, limit = 10, keyword = '') {
  try {
    const params = {
      page: page,
      limit: limit
    };
    
    if (keyword) {
      params.key = keyword;
    }
    
    const response = await axios.get('/api/v1/config-center/account-auth', {
      params: params,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { list, count } = response.data.data;
      return { list, count };
    }
  } catch (error) {
    console.error('获取账号列表失败:', error);
  }
}
```

---

### 4. 获取所有账号列表（不分页）

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth/all`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：获取所有账号列表（不分页）。返回的密码字段为空（已隐藏）。

**请求参数**：无

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "alias": "生产环境服务器",
      "host": "192.168.1.100",
      "port": 22,
      "name": "root",
      "password": "",
      "type": 1,
      "remark": "生产环境主服务器",
      "create_time": "2025-12-14T10:00:00Z",
      "update_time": "2025-12-14T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**前端调用示例**
```javascript
async function getAllAccountAuthList() {
  try {
    const response = await axios.get('/api/v1/config-center/account-auth/all', {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const accountList = response.data.data;
      return accountList;
    }
  } catch (error) {
    console.error('获取账号列表失败:', error);
  }
}
```

---

### 5. 修改账号

**接口信息**
- **路径**：`PUT /api/v1/config-center/account-auth`
- **方法**：PUT
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：`application/json`

**接口说明**：修改账号信息。如果密码字段为空字符串，则不更新密码（保持原密码）；如果提供了密码，则加密后更新。

**请求参数**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | uint | 是 | 账号ID（必须） |
| alias | string | 是 | 凭证名称/别名 |
| host | string | 是 | IP地址或主机名 |
| port | int | 是 | 端口号（1-65535） |
| name | string | 是 | 用户名 |
| password | string | 否 | 密码/密钥（为空字符串时不更新密码，提供新值时加密后更新） |
| type | int | 是 | 认证类型（1-密码认证，2-密钥认证，3-公钥认证） |
| remark | string | 否 | 备注信息 |

**请求示例**

更新账号信息（不更新密码）：
```json
{
  "id": 1,
  "alias": "生产环境服务器-更新",
  "host": "192.168.1.100",
  "port": 22,
  "name": "root",
  "password": "",
  "type": 1,
  "remark": "更新后的备注"
}
```

更新账号信息（包括密码）：
```json
{
  "id": 1,
  "alias": "生产环境服务器",
  "host": "192.168.1.100",
  "port": 22,
  "name": "root",
  "password": "new_password",
  "type": 1,
  "remark": "生产环境主服务器"
}
```

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "修改账号成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "修改账号失败: 账号不存在"
}
```

**错误码说明**
| 错误信息 | 说明 |
|----------|------|
| 缺少账号ID | id 字段缺失或为0 |
| 参数验证失败 | 必填字段缺失或格式不正确 |
| 认证类型无效 | type 必须是 1、2 或 3 |
| 端口号必须在1-65535之间 | port 超出有效范围 |
| 账号不存在 | 指定的账号ID不存在 |
| 凭证别名已存在 | 新别名已存在，不能重复 |
| 密码加密失败 | 密码加密过程中出现错误 |
| 数据库保存失败 | 数据库操作失败 |

**前端调用示例**
```javascript
async function updateAccountAuth(accountData) {
  try {
    const response = await axios.put('/api/v1/config-center/account-auth', accountData, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('更新账号成功');
      loadAccountAuthList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('更新账号失败:', error);
  }
}
```

---

### 6. 删除账号

**接口信息**
- **路径**：`DELETE /api/v1/config-center/account-auth/:id`
- **方法**：DELETE
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：根据ID删除账号，删除操作不可恢复。

**请求参数（Path）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 账号ID |

**成功响应**
```json
{
  "code": 0,
  "data": {},
  "msg": "删除账号成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "删除账号失败: 账号不存在"
}
```

**前端调用示例**
```javascript
async function deleteAccountAuth(id) {
  if (!confirm('确定要删除该账号吗？')) {
    return;
  }
  
  try {
    const response = await axios.delete(`/api/v1/config-center/account-auth/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      alert('删除成功');
      loadAccountAuthList();
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('删除账号失败:', error);
  }
}
```

---

### 7. 解密密码

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth/decrypt-password`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：根据账号ID解密密码，返回明文密码。公钥认证时返回空字符串。

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | int | 是 | 账号ID |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "alias": "生产环境服务器",
    "password": "plaintext_password"
  },
  "msg": "成功"
}
```

**公钥认证（无密码）响应**
```json
{
  "code": 0,
  "data": {
    "id": 2,
    "alias": "公钥认证服务器",
    "password": ""
  },
  "msg": "成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "解密密码失败: invalid ciphertext"
}
```

**安全提示**：此接口返回明文密码，请确保在安全的环境中使用，并妥善保管返回的密码信息。

**前端调用示例**
```javascript
async function decryptPassword(accountId) {
  try {
    const response = await axios.get('/api/v1/config-center/account-auth/decrypt-password', {
      params: { id: accountId },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const { id, alias, password } = response.data.data;
      console.log('账号ID:', id);
      console.log('别名:', alias);
      console.log('解密后的密码:', password);
      return password;
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('解密密码失败:', error);
  }
}
```

---

### 8. 根据类型查询账号

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth/type`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：根据账号类型查询账号列表。返回的密码字段为空（已隐藏）。

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | int | 是 | 账号类型（1-密码认证，2-密钥认证，3-公钥认证） |

**成功响应**
```json
{
  "code": 0,
  "data": [
    {
      "id": 1,
      "alias": "生产环境服务器",
      "host": "192.168.1.100",
      "port": 22,
      "name": "root",
      "password": "",
      "type": 1,
      "remark": "生产环境主服务器",
      "create_time": "2025-12-14T10:00:00Z",
      "update_time": "2025-12-14T10:00:00Z"
    }
  ],
  "msg": "成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "认证类型无效，必须是1(密码认证)、2(密钥认证)或3(公钥认证)"
}
```

**前端调用示例**
```javascript
async function getAccountAuthByType(accountType) {
  try {
    const response = await axios.get('/api/v1/config-center/account-auth/type', {
      params: { type: accountType },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const accountList = response.data.data;
      return accountList;
    }
  } catch (error) {
    console.error('根据类型查询账号失败:', error);
  }
}
```

---

### 9. 根据别名查询账号

**接口信息**
- **路径**：`GET /api/v1/config-center/account-auth/alias`
- **方法**：GET
- **鉴权**：需要鉴权（Bearer Token）
- **Content-Type**：无需

**接口说明**：根据账号别名查询账号信息。返回的密码字段为空（已隐藏）。

**请求参数（Query）**
| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| alias | string | 是 | 账号别名 |

**成功响应**
```json
{
  "code": 0,
  "data": {
    "id": 1,
    "alias": "生产环境服务器",
    "host": "192.168.1.100",
    "port": 22,
    "name": "root",
    "password": "",
    "type": 1,
    "remark": "生产环境主服务器",
    "create_time": "2025-12-14T10:00:00Z",
    "update_time": "2025-12-14T10:00:00Z"
  },
  "msg": "成功"
}
```

**失败响应**
```json
{
  "code": 7,
  "data": {},
  "msg": "账号不存在"
}
```

**前端调用示例**
```javascript
async function getAccountAuthByAlias(alias) {
  try {
    const response = await axios.get('/api/v1/config-center/account-auth/alias', {
      params: { alias: alias },
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (response.data.code === 0) {
      const accountInfo = response.data.data;
      return accountInfo;
    } else {
      alert(response.data.msg);
    }
  } catch (error) {
    console.error('根据别名查询账号失败:', error);
  }
}
```

---

## 注意事项

1. **验证码有效期**：验证码有时效性，建议每次登录前重新获取
2. **Token 存储**：建议使用 `localStorage` 或 `sessionStorage` 存储 token
3. **Token 过期**：当收到 401 状态码时，应清除 token 并跳转到登录页
4. **错误处理**：所有接口都应进行错误处理，给用户友好的提示
5. **Content-Type**：POST/PUT/DELETE 请求需要设置 `Content-Type: application/json`
6. **分页参数**：分页接口的 `page` 从 1 开始，不是从 0 开始
7. **账号认证管理**：
   - 所有密码/密钥在存储前都会使用 AES-256-GCM 加密
   - 查询接口返回的数据中，password 字段会被隐藏（返回空字符串）
   - 只有通过"解密密码"接口才能获取明文密码
   - 别名（alias）必须唯一，不能重复
   - 认证类型：1-密码认证（需要密码），2-密钥认证（需要密钥），3-公钥认证（密码可为空）
   - 更新账号时，如果 password 为空字符串，则不更新密码；如果提供了 password 值，则会加密后更新
   - 端口号必须在 1-65535 之间
   - 分页接口每页最大数量限制为 100

---

**文档版本**：v1.2  
**最后更新**：2025-12-14

