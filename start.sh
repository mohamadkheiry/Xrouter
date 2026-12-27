docker stop xrouter
docker rm xrouter
docker build -t xrouter .
docker run -d --name xrouter -p 21128:21128 --env-file .env -v xrouter-data:/app/data xrouter