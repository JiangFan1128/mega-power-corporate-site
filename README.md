# MEGA POWER 企业官网（静态站）

基于 `MEGA-网站准备.pdf` 内容整理的企业展示官网，支持：

- 本地快速启动测试
- GitHub 新仓库托管
- 阿里云 ECS + Nginx 上线

## 1. 本地运行

在项目根目录执行：

```powershell
python -m http.server 8080
```

浏览器访问：

- `http://127.0.0.1:8080`

## 2. 初始化 Git 并首次提交

```powershell
git init
git add .
git commit -m "feat: launch MEGA POWER corporate website"
```

## 3. 创建 GitHub 新仓库并推送

先登录 GitHub CLI（若未登录）：

```powershell
gh auth login
```

创建仓库并推送（仓库名可改）：

```powershell
gh repo create mega-power-website --public --source . --remote origin --push
```

## 4. 阿里云 ECS 上线（Nginx）

### 4.1 服务器安装

```bash
sudo apt update
sudo apt install -y nginx git
```

### 4.2 拉取项目到站点目录

```bash
sudo mkdir -p /var/www/mega-power
sudo chown -R $USER:$USER /var/www/mega-power
cd /var/www/mega-power
git clone <你的GitHub仓库URL> .
```

### 4.3 Nginx 配置

新建 `/etc/nginx/sites-available/mega-power.conf`：

```nginx
server {
    listen 80;
    server_name _;

    root /var/www/mega-power;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

启用配置并重启：

```bash
sudo ln -sf /etc/nginx/sites-available/mega-power.conf /etc/nginx/sites-enabled/mega-power.conf
sudo nginx -t
sudo systemctl restart nginx
```

### 4.4 域名与 HTTPS（可选但建议）

- 在阿里云 DNS 将域名 A 记录指向 ECS 公网 IP
- 使用 Certbot 配置 HTTPS：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx
```

## 5. 后续同步更新流程

本地改完后：

```powershell
git add .
git commit -m "chore: update website content"
git push
```

ECS 同步：

```bash
cd /var/www/mega-power
git pull
sudo systemctl reload nginx
```

## 6. 待你替换的信息

- `index.html` 中联系邮箱（目前是占位符）
- `index.html` 中公司正式联系方式、地址、备案信息
