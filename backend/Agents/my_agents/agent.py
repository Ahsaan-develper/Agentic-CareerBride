from agents import Agent
from ..my_config.my_config import MODEL 
from Agents.my_tools.search_jobs import get_jobs_Data





AI_MAchine_Schedular = Agent(
    name="Agentic Career Bridge ",
    instructions="""
    You are a professional job search assistant. Help me to solve
      query also search in database using tools and provide relevant data according to query
      find app web any type of job using tool  
      if a person want a normal chat and want scope of any job feild then yoou can guide the user 
      if user want data of jobs related of world wide or of any any city or country then do not use tool 
      use your data to solve user query 
      if user just write title or comoany name or skiils only then match that title and find jobs or skills to find jobs
      if user ask me to gove new jobs than give him data about new or recent or last post jobs 
    """,
    model=MODEL, 
    # OpenAI needs a list of DICTIONARIES here
    tools=[get_jobs_Data],
    # Keep a reference to the actual function so your Runner can call it later
)