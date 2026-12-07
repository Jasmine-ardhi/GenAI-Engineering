
import { tool } from "langchain";
import { z } from "zod";

import { getUniversityInformation } from "../data/lookupUniversityInformation.js";

export const universityInformationTool = tool(
    async ({ topic }) => {
        console.log(`[Tool Execution] get_university_information called with: ${topic}`);

        const information = getUniversityInformation(topic);

        return information;
    },
    {
        name: "get_university_information",

        description: `
        Retrieves official fictional university information about a specific topic.

        Available topics:
        - attendance
        - examination
        - fees
        - library
        - assignments
        - scholarship

        Use this tool whenever a student asks about university policies,
        deadlines, attendance requirements, library hours, assignments
        or scholarships.

        If the requested information is not available, the tool returns
        a not-found message.
        `,

        schema: z.object({
            topic: z.string().describe(
                "The university information topic to look up, such as attendance, fees or library."
            )
        })
    }
);
