from fastapi import FastAPI
import grpc
import chat_pb2
import chat_pb2_grpc

app = FastAPI()

# Connect to backend gRPC server (Docker service name)
channel = grpc.insecure_channel("backend:50051")
stub = chat_pb2_grpc.ChatServiceStub(channel)

@app.get("/send")
async def send_message(user: str, text: str):
    # Always return the backend response
    response = stub.SendMessage(chat_pb2.ChatMessage(user=user, text=text))
    return {"reply": response.reply}
