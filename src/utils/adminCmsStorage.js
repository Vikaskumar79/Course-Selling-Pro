import {
  ADMIN_CMS_STORAGE_KEY,
  createDefaultAdminCmsData,
  isValidAdminCmsData,
  migrateAdminCmsData,
} from "../data/adminCmsData";

export function readAdminCmsData() {
  try {
    const stored = window.localStorage.getItem(ADMIN_CMS_STORAGE_KEY);
    if (!stored) {
      return {
        data: createDefaultAdminCmsData(),
        storageBlocked: false,
        storageError: "",
      };
    }

    const original = JSON.parse(stored);
    const parsed = migrateAdminCmsData(original);
    if (!isValidAdminCmsData(parsed)) {
      throw new Error("The saved demo data has an unsupported shape.");
    }

    if (parsed !== original) {
      try {
        window.localStorage.setItem(ADMIN_CMS_STORAGE_KEY, JSON.stringify(parsed));
      } catch (error) {
        console.error("Could not update the saved admin preview data schema.", error);
        return {
          data: parsed,
          storageBlocked: true,
          storageError:
            "The saved preview data was upgraded for this session, but the browser could not store that update. Editing is paused until demo data is reset.",
        };
      }
    }

    return { data: parsed, storageBlocked: false, storageError: "" };
  } catch (error) {
    console.error("Could not read the admin preview data from this browser.", error);
    return {
      data: createDefaultAdminCmsData(),
      storageBlocked: true,
      storageError:
        "Saved preview data could not be read. Editing is paused to avoid overwriting it. Reset demo data to restore the sample set.",
    };
  }
}

export function writeAdminCmsData(data) {
  try {
    window.localStorage.setItem(ADMIN_CMS_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Could not save admin preview data in this browser.", error);
    throw new Error(
      "Browser storage is unavailable or full. Changes remain temporary for this page session."
    );
  }
}

export function clearAdminCmsData() {
  try {
    window.localStorage.removeItem(ADMIN_CMS_STORAGE_KEY);
  } catch (error) {
    console.error("Could not clear admin preview data from this browser.", error);
    throw new Error(
      "Browser storage could not be cleared. Please check this browser's storage settings and try again."
    );
  }
}
