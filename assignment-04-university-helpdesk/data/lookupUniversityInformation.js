
import { universityInformation } from "./universityInformation.js";

export function getUniversityInformation(topic) {
    console.log(`[University Lookup] Searching for topic: ${topic}`);

    const normalizedTopic = topic.trim().toLowerCase();

    const result = universityInformation.find(
        item => item.topic.toLowerCase() === normalizedTopic
    );

    if (!result) {
        return `No university information found for the topic: ${topic}.`;
    }

    return result.information;
}
