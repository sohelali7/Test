import {
  IActiveEmail,
  TSetEmailState,
  IPersistEmailStoreTargetState,
} from "./types";
import { localStorageUtil } from "@/utils";

// Local Storage Key for Persisted Auth State
export const STORAGE_KEY_EMAIL_STATE = "error-logs.0.0.p";

/**
 * This tracks persisted session state in local storage.
 * Covers (activeSession|activityLog|allSessionsById|allSessionsByIndex)
 */
export const loadPersistedAuthStore =
  (): IPersistEmailStoreTargetState | null => {
    // Call get method to retrieve the stored data
    const storedData = localStorageUtil.get<IPersistEmailStoreTargetState>(
      STORAGE_KEY_EMAIL_STATE
    );

    // If the stored data is not null and is an object, return it
    if (storedData && typeof storedData === "object") {
      return storedData as IPersistEmailStoreTargetState; // Cast to the expected type
    }

    return null; // Return null if storedData is null or not an object
  };

/**
 * This persists the session information to secure local storage.
 */
export const persistAuthStore = (targetState: IPersistEmailStoreTargetState) => {
  const prevState = loadPersistedAuthStore();

  // Ensure prevState is an object or default to an empty object
  const newState = {
    ...(prevState ?? {}), // If prevState is null, default to an empty object
    ...targetState,
  };

  localStorageUtil.set(STORAGE_KEY_EMAIL_STATE, newState);
};

/**
 * Adds a new session instance to track across the app.
 */
export function addNewSessionCallback(set: TSetEmailState) {
  return function addNewSession(newSession: IActiveEmail) {
    set(() => {
      const updatedState = {
        activeEmail: newSession,
      };

      persistAuthStore(updatedState);

      return updatedState;
    });
  };
}

/**
 * This removes the session instance from the application state & local storage.
 */
export function removeSessionCallback(set: TSetEmailState) {
  return function removeEmail() {
    set(() => {
      const updatedState = {
        activeEmail: null,
      };

      persistAuthStore(updatedState);

      return updatedState;
    });
  };
}

/**
 * This updates the active session in both local & app memory.
 */
export function updateActiveEmailCallback(set: TSetEmailState) {
  return function updateActiveEmail(updatedData: Partial<IActiveEmail>) {
    set((state) => {
      const updatedActiveEmail: IActiveEmail = {
        ...state.activeEmail,
        ...updatedData,
      };

      const updatedState: IPersistEmailStoreTargetState = {
        activeEmail: updatedActiveEmail,
      };

      persistAuthStore(updatedState); // Persist the updated active session
      return updatedState;
    });
  };
}
