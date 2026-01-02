from agents import function_tool
from database import db

@function_tool
async def get_jobs_Data(query: str):
    """
    Searches the database for job posts based on a query. 
    Matches against Company name, Job Title, Skills, and Description. if user write only one 
    field like web or just give me new jobs data then handle it and use this data web is title and 
    new jobs means give him any last or recent post job if query have in word like dev ops etc search it as title skill 
    description and give result
    """
    try:
        print(f"--- TOOL CALL: Searching jobs for '{query}' ---")
        
        jobs = await db.jobpost.find_many(
            where={
                "OR": [
                    {"Company": {"contains": query, "mode": "insensitive"}},
                    {"jobTitle": {"contains": query, "mode": "insensitive"}},
                    {"skill": {"contains": query, "mode": "insensitive"}},
                    {"desc": {"contains": query, "mode": "insensitive"}},
                    # Note: Removed createdAt from here because it's a Date, not a String.
                ]
            },
            take=10  ,
            order={"createdAt":"desc"}
        )

        if not jobs:
            print("--- TOOL RESULT: No jobs found ---")
            return f"I searched the database for '{query}' but found no matching jobs."

        # Format the results into a clean string for the AI
        formatted_list = []
        for j in jobs:
            # Clean up the date for the AI (e.g., 2023-10-25)
            date_str = j.createdAt.strftime("%Y-%m-%d") if j.createdAt else "Unknown date"
            
            formatted_list.append(
                f"Company: {j.Company} | Title: {j.jobTitle} | "
                f"Skills: {j.skill} | Posted: {date_str} | "
                f"Description: {j.desc[:150]}..." # Truncated for token efficiency
            )

        results = "\n---\n".join(formatted_list)
        print(f"--- TOOL RESULT: Found {len(jobs)} jobs ---")
        
        return results

    except Exception as e:
        print(f"--- TOOL ERROR: {str(e)} ---")
        return f"Database error while searching for jobs: {str(e)}"
