

// 业务分组接口
interface BusinessGroup {
  id: number;
  name: string;
  code: string;
  parent_id: number;
  sort: number;
  status: number; // 1-启用，2-禁用
  description: string;
  create_time?: string;
  children?: BusinessGroup[];
  host_count?: number; // 主机数量
}

// 主机接口定义
interface Host {
  id: number;
  hostName: string;
  groupId: number;
  groupName?: string;
  privateIp: string;
  publicIp: string;
  sshIp: string;
  sshName: string;
  sshKeyId?: number;
  sshPort: number;
  remark: string;
  vendor: number; // 1->自建,2->阿里云,3->腾讯云
  region: string;
  instanceId: string;
  name: string;
  os: string;
  status: number; // 1->认证成功,2->未认证,3->认证失败
  cpu: string;
  memory: string;
  disk: string;
  billingType: string;
  createTime?: string;
  expireTime?: string;
  updateTime?: string;
  // 添加监控相关字段
  cpuUsage?: number; // CPU使用率百分比
  memoryUsage?: number; // 内存使用率百分比
  diskUsage?: number; // 磁盘使用率百分比
  processCount?: number; // 进程数
  portCount?: number; // 端口数
  isOnline?: boolean; // 是否在线
}

// 账号认证接口
interface AccountAuth {
  id: number;
  alias: string;
  host: string;
  port: number;
  name: string;
  password: string; // 加密后的密码
  type: number;
  remark: string;
  create_time?: string;
  update_time?: string;
}

// API响应数据结构
interface ApiResponse<T = any> {
  code: number;
  data: T;
  msg: string;
}

// 通用API请求函数
export async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('token');
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
      ...options.headers,
    },
  };

  // 如果是POST或PUT请求且Content-Type为application/json，则将body转换为JSON字符串
  if (
    (options.method === 'POST' || options.method === 'PUT') &&
    config.headers &&
    (config.headers as Record<string, string>)['Content-Type'] === 'application/json' &&
    options.body &&
    typeof options.body === 'object' &&
    !(options.body instanceof FormData) // FormData不需要转换为JSON
  ) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const fullUrl = url.startsWith('/api/v1') ? url : `/api/v1${url}`;
    const response = await fetch(fullUrl, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: ApiResponse<T> = await response.json();
    
    // 根据业务状态码处理
    if (data.code !== 0) {
      console.error('API请求失败:', data.msg);
      throw new Error(data.msg || '请求失败');
    }
    
    return data;
  } catch (error) {
    console.error('API请求失败:', error);
    throw error;
  }
}

// 主机相关API
export const hostApi = {
  // 获取主机列表（分页）
  getHosts: (params: { page: number; limit: number; key?: string; status?: number; sort?: string }) => {
    const queryParams = new URLSearchParams();
    queryParams.append('page', params.page.toString());
    queryParams.append('limit', params.limit.toString());
    if (params.key) queryParams.append('key', params.key);
    if (params.status) queryParams.append('status', params.status.toString());
    if (params.sort) queryParams.append('sort', params.sort);
    
    return request(`/cmdb/hosts?${queryParams.toString()}`);
  },
  
  // 获取所有主机列表
  getAllHosts: () => request<Host[]>('/cmdb/hosts/all'),
  
  // 根据ID获取主机
  getHostById: (id: number) => 
    request<Host>(`/cmdb/hosts/info?id=${id}`),
  
  // 根据名称获取主机
  getHostByName: (name: string) => 
    request<Host>(`/cmdb/hosts/name?name=${name}`),
  
  // 根据IP查询主机（单条）
  getHostByIP: (ip: string) => 
    request<Host>(`/cmdb/hosts/ip?ip=${ip}`),
  
  // 根据实例ID查询主机
  getHostByInstanceId: (instanceId: string) => 
    request<Host>(`/cmdb/hosts/instance?instance_id=${instanceId}`),
  
  // 创建主机
  createHost: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      host_name: data.hostName,
      group_id: data.groupId,
      ssh_ip: data.sshIp,
      ssh_name: data.sshName,
      ssh_key_id: data.sshKeyId,
      ssh_port: data.sshPort,
      private_ip: data.privateIp,
      public_ip: data.publicIp,
      instance_id: data.instanceId,
      billing_type: data.billingType,
      create_time: data.create_time,
      expire_time: data.expireTime,
      update_time: data.updateTime
    };
    // 删除原始驼峰命名字段
    delete transformedData.hostName;
    delete transformedData.groupId;
    delete transformedData.sshIp;
    delete transformedData.sshName;
    delete transformedData.sshKeyId;
    delete transformedData.sshPort;
    delete transformedData.privateIp;
    delete transformedData.publicIp;
    delete transformedData.instanceId;
    delete transformedData.billingType;
    delete transformedData.create_time;
    delete transformedData.expireTime;
    delete transformedData.updateTime;
    
    return request('/cmdb/hosts', { 
      method: 'POST',
      body: transformedData 
    });
  },
  
  // 更新主机
  updateHost: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      host_name: data.hostName,
      group_id: data.groupId,
      ssh_ip: data.sshIp,
      ssh_name: data.sshName,
      ssh_key_id: data.sshKeyId,
      ssh_port: data.sshPort,
      private_ip: data.privateIp,
      public_ip: data.publicIp,
      instance_id: data.instanceId,
      billing_type: data.billingType,
      create_time: data.create_time,
      expire_time: data.expireTime,
      update_time: data.updateTime
    };
    // 删除原始驼峰命名字段
    delete transformedData.hostName;
    delete transformedData.groupId;
    delete transformedData.sshIp;
    delete transformedData.sshName;
    delete transformedData.sshKeyId;
    delete transformedData.sshPort;
    delete transformedData.privateIp;
    delete transformedData.publicIp;
    delete transformedData.instanceId;
    delete transformedData.billingType;
    delete transformedData.create_time;
    delete transformedData.expireTime;
    delete transformedData.updateTime;
    
    return request('/cmdb/hosts', { 
      method: 'PUT',
      body: transformedData 
    });
  },
  
  // 删除主机
  deleteHost: (id: number) => 
    request(`/cmdb/hosts/${id}`, { 
      method: 'DELETE'
    }),
  
  // 根据分组ID获取主机列表
  getHostsByGroupId: (groupId: number) => 
    request<Host[]>(`/cmdb/hosts/group?group_id=${groupId}`),
  
  // 根据主机名称模糊查询
  searchHostsByName: (name: string) => 
    request<Host[]>(`/cmdb/hosts/search/name?name=${name}`),
  
  // 根据IP查询（列表）
  searchHostsByIP: (ip: string) => 
    request<Host[]>(`/cmdb/hosts/search/ip?ip=${ip}`),
  
  // 根据状态查询
  getHostsByStatus: (status: number) => 
    request<Host[]>(`/cmdb/hosts/status?status=${status}`),
  
  // 从Excel导入主机
  importHosts: (file: File, groupId?: number) => {
    const formData = new FormData();
    formData.append('file', file);
    if (groupId) {
      formData.append('groupId', groupId.toString());
    }
    
    return request('/cmdb/hosts/import', { 
      method: 'POST',
      body: formData,
      // 注意：使用FormData时不要设置Content-Type，让浏览器自动设置
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
      } as any
    });
  },
  
  // 同步主机基本信息
  syncHostBasicInfo: (id: number, basicInfo: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...basicInfo,
      host_name: basicInfo.hostName,
      private_ip: basicInfo.privateIp,
      public_ip: basicInfo.publicIp,
      instance_id: basicInfo.instanceId,
      billing_type: basicInfo.billingType,
      create_time: basicInfo.createTime,
      expire_time: basicInfo.expireTime,
      update_time: basicInfo.updateTime
    };
    // 删除原始驼峰命名字段
    delete transformedData.hostName;
    delete transformedData.privateIp;
    delete transformedData.publicIp;
    delete transformedData.instanceId;
    delete transformedData.billingType;
    delete transformedData.createTime;
    delete transformedData.expireTime;
    delete transformedData.updateTime;
    
    return request(`/cmdb/hosts/${id}/sync`, { 
      method: 'POST',
      body: transformedData 
    });
  },
};

// 业务分组相关API
export const businessGroupApi = {
  // 获取所有业务分组
  getBusinessGroups: () => request<BusinessGroup[]>('/cmdb/business-groups'),
  
  // 获取所有业务分组及关联主机数量
  getBusinessGroupsWithHostCount: () => request<BusinessGroup[]>('/cmdb/business-groups/with-host-count'),
  
  // 根据名称查询业务分组
  getBusinessGroupByName: (name: string) => 
    request<BusinessGroup>(`/cmdb/business-groups/name?name=${name}`),
  
  // 创建业务分组
  createBusinessGroup: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      parent_id: data.parentId,
      group_id: data.groupId
    };
    // 删除原始驼峰命名字段
    delete transformedData.parentId;
    delete transformedData.groupId;
    
    return request('/cmdb/business-groups', { 
      method: 'POST',
      body: transformedData 
    });
  },
  
  // 更新业务分组
  updateBusinessGroup: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      parent_id: data.parentId,
      group_id: data.groupId
    };
    // 删除原始驼峰命名字段
    delete transformedData.parentId;
    delete transformedData.groupId;
    
    return request('/cmdb/business-groups', { 
      method: 'PUT',
      body: transformedData 
    });
  },
  
  // 删除业务分组
  deleteBusinessGroup: (id: number) => 
    request(`/cmdb/business-groups/${id}`, { 
      method: 'DELETE'
    }),
};

// 账号认证相关API
export const accountAuthApi = {
  // 获取账号列表（分页）
  getAccountAuths: (params: { page: number; limit: number; key?: string; type?: number; sort?: string }) => {
    const queryParams = new URLSearchParams();
    queryParams.append('page', params.page.toString());
    queryParams.append('limit', params.limit.toString());
    if (params.key) queryParams.append('key', params.key);
    if (params.type) queryParams.append('type', params.type.toString());
    if (params.sort) queryParams.append('sort', params.sort);
    
    return request(`/config-center/account-auth?${queryParams.toString()}`);
  },
  
  // 获取所有账号列表
  getAllAccountAuths: () => request('/config-center/account-auth/all'),
  
  // 根据ID获取账号
  getAccountAuthById: (id: number) => 
    request(`/config-center/account-auth/info?id=${id}`),
  
  // 创建账号
  createAccountAuth: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      access_key_id: data.accessKeyId,
      access_key_secret: data.accessKeySecret
    };
    // 删除原始驼峰命名字段（如果存在）
    delete transformedData.accessKeyId;
    delete transformedData.accessKeySecret;
    
    return request('/config-center/account-auth', { 
      method: 'POST',
      body: transformedData 
    });
  },
  
  // 更新账号
  updateAccountAuth: (data: any) => {
    // 将驼峰命名转换为下划线命名
    const transformedData = {
      ...data,
      access_key_id: data.accessKeyId,
      access_key_secret: data.accessKeySecret
    };
    // 删除原始驼峰命名字段（如果存在）
    delete transformedData.accessKeyId;
    delete transformedData.accessKeySecret;
    
    return request('/config-center/account-auth', { 
      method: 'PUT',
      body: transformedData 
    });
  },
  
  // 删除账号
  deleteAccountAuth: (id: number) => 
    request(`/config-center/account-auth/${id}`, { 
      method: 'DELETE'
    }),
  
  // 解密密码
  decryptPassword: (id: number) => 
    request(`/config-center/account-auth/decrypt-password?id=${id}`),
  
  // 根据类型查询账号
  getAccountAuthByType: (type: number) => 
    request(`/config-center/account-auth/type?type=${type}`),
  
  // 根据别名查询账号
  getAccountAuthByAlias: (alias: string) => 
    request(`/config-center/account-auth/alias?alias=${alias}`),
};