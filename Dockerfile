FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
# 启动 Vite 并允许外部访问
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "8081"]