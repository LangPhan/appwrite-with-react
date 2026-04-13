import {
  Account,
  Client,
  Databases,
  TablesDB,
} from "appwrite";

const client = new Client()
  .setEndpoint(
    import.meta.env
      .VITE_APPWRITE_ENDPOINT,
  )
  .setProject(
    import.meta.env
      .VITE_APPWRITE_PROJECT_ID,
  );

const account = new Account(client);
const databases = new Databases(client);
const tablesDB = new TablesDB(client);

export {
  account,
  client,
  databases,
  tablesDB,
};
