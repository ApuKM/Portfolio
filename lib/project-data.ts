import { ObjectId } from "mongodb";
import clientPromise, { DB_NAME, PROJECTS_COLLECTION } from "@/lib/mongodb";
import { demoProjects } from "@/lib/demo-projects";
import { Project } from "@/lib/types/project";

async function getProjectCollection() {
  try {
    const client = await clientPromise;
    return client.db(DB_NAME).collection<Project>(PROJECTS_COLLECTION);
  } catch (error) {
    console.error("[project-data] MongoDB unavailable:", error);
    return null;
  }
}

// Convert MongoDB documents with ObjectId to plain JSON serializable objects
// required across the Server-to-Client Component boundary in Next.js
function serializeProject(doc: any): Project {
  const plain = {
    ...doc,
    _id: doc._id ? doc._id.toString() : "",
    order: doc.order ?? 0,
    title: doc.title ?? "",
    image: doc.image ?? "",
    shortDescription: doc.shortDescription ?? "",
    fullDescription: doc.fullDescription ?? "",
    techStack: Array.isArray(doc.techStack) ? doc.techStack : [],
    liveUrl: doc.liveUrl ?? "",
    githubUrl: doc.githubUrl ?? "",
    challenges: Array.isArray(doc.challenges) ? doc.challenges : [],
    futurePlans: Array.isArray(doc.futurePlans) ? doc.futurePlans : [],
  };

  return JSON.parse(JSON.stringify(plain));
}

function fallbackProjects(limit?: number): Project[] {
  const projects = typeof limit === "number"
    ? demoProjects.slice(0, Math.min(limit, demoProjects.length))
    : demoProjects;

  return projects.map(serializeProject);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const collection = await getProjectCollection();

    if (!collection) {
      return fallbackProjects(3);
    }

    const rawProjects = await collection
      .find({})
      .sort({ order: 1 })
      .limit(3)
      .toArray();

    if (!rawProjects || rawProjects.length === 0) {
      return fallbackProjects(3);
    }

    return rawProjects.map(serializeProject);
  } catch (error) {
    console.error("[project-data] Failed to load featured projects:", error);
    return fallbackProjects(3);
  }
}

export async function getAllProjects(): Promise<Project[]> {
  try {
    const collection = await getProjectCollection();

    if (!collection) {
      return fallbackProjects();
    }

    const rawProjects = await collection.find({}).sort({ order: 1 }).toArray();

    if (!rawProjects || rawProjects.length === 0) {
      return fallbackProjects();
    }

    return rawProjects.map(serializeProject);
  } catch (error) {
    console.error("[project-data] Failed to load all projects:", error);
    return fallbackProjects();
  }
}

export async function getProjectById(id: string): Promise<Project | null> {
  try {
    const collection = await getProjectCollection();

    if (!collection) {
      const demo = demoProjects.find((p) => p._id.toString() === id);
      return demo ? serializeProject(demo) : null;
    }

    const projectByStringId = await collection.findOne({ _id: id });
    if (projectByStringId) {
      return serializeProject(projectByStringId);
    }

    if (ObjectId.isValid(id)) {
      const projectByObjectId = await collection.findOne({ _id: new ObjectId(id) });
      if (projectByObjectId) {
        return serializeProject(projectByObjectId);
      }
    }

    const demo = demoProjects.find((p) => p._id.toString() === id);
    return demo ? serializeProject(demo) : null;
  } catch (error) {
    console.error(`[project-data] Failed to find project ${id}:`, error);
    const demo = demoProjects.find((p) => p._id.toString() === id);
    return demo ? serializeProject(demo) : null;
  }
}
