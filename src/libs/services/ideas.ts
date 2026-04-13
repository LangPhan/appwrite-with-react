import {
  ID,
  Query,
  type Models,
} from "appwrite";
import { tablesDB } from "../appwrite";

export const IDEAS_DATABASE_ID =
  import.meta.env
    .VITE_APPWRITE_DATABASE_ID ?? "";

export const IDEAS_TABLE_ID =
  import.meta.env
    .VITE_APPWRITE_IDEA_TABLE_ID ?? "";

export type Idea = Models.Row & {
  userId: string;
  title: string;
  description: string;
};

export type NewIdeaInput = Pick<
  Idea,
  "userId" | "title" | "description"
>;

export async function listIdeas() {
  const response =
    await tablesDB.listRows<Idea>({
      databaseId: IDEAS_DATABASE_ID,
      tableId: IDEAS_TABLE_ID,
      queries: [
        Query.orderDesc("$createdAt"),
        Query.limit(10),
      ],
    });

  return response.rows;
}

export async function addIdea(
  idea: NewIdeaInput,
) {
  return tablesDB.createRow<Idea>({
    databaseId: IDEAS_DATABASE_ID,
    tableId: IDEAS_TABLE_ID,
    rowId: ID.unique(),
    data: idea,
  });
}

export async function removeIdea(
  id: string,
) {
  await tablesDB.deleteRow({
    databaseId: IDEAS_DATABASE_ID,
    tableId: IDEAS_TABLE_ID,
    rowId: id,
  });
}
