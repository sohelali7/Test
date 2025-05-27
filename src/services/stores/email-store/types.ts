/**
 * TODO: Update the IUser based on the response we get from the API.
 * This represents the user information fetched from the backend.
 */

export interface IActiveEmail {
  email?: string ;
}

/**
 * -----------------------------------------------------------------------------
 * These types are used for tracking stateful logic for the Auth Session Store
 */
export interface IEmailState {
  activeEmail: IActiveEmail | null ;
  addNewEmail: (email: IActiveEmail) => void;
  removeEmail: () => void;
  updateActiveEmail: (email: IActiveEmail) => void;
}

export type IPersistEmailStoreTargetState = Partial<
  Pick<IEmailState, "activeEmail">
>;

export type TSetEmailState = (
  partial:
    | IEmailState
    | Partial<IEmailState>
    | ((state: IEmailState) => IEmailState | Partial<IEmailState>),
  replace?: false | undefined
) => void;
