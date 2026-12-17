from fastapi import FastAPI

app = FastAPI(title="Investor API")


@app.get("/api")
def welcome() -> dict[str, str]:
    return {"message": "Welcome to the Investor API."}
