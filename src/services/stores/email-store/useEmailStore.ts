import { createZustandStore } from "../../zustand"

import { IEmailState } from "./types"

import {
  addNewSessionCallback,
  loadPersistedAuthStore,
  removeSessionCallback,
  updateActiveEmailCallback,
} from "./callbacks"

/**
 * This tracks changes to the active session when the user logins, user, their
 * activity log and flushes them when they log out.
 */
export const useEmailStore = createZustandStore<IEmailState>((set) => {
  const localAuthData = loadPersistedAuthStore()
  return {
    activeEmail: localAuthData?.activeEmail ?? null,
    addNewEmail: addNewSessionCallback(set),
    removeEmail: removeSessionCallback(set),
    updateActiveEmail: updateActiveEmailCallback(set),
  };
})
