from decouple import config
from agents import OpenAIChatCompletionsModel , AsyncOpenAI

key = config("GEMINI_API_KEY")
base_url = config("base_url")

gemini_client = AsyncOpenAI(
    api_key=key,
    base_url=base_url
)

MODEL = OpenAIChatCompletionsModel (
    model="gemini-2.5-flash" ,
    openai_client=gemini_client
)