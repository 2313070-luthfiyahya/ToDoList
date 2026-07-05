export type AppUser = {
    name: string;
    email: string;
    password: string;
  };
  
  const USER_KEY = "todo-user";
  const SESSION_KEY = "todo-session";
  
  export function getRegisteredUser(): AppUser | null {
    const savedUser = window.localStorage.getItem(USER_KEY);
  
    if (!savedUser) return null;
  
    try {
      return JSON.parse(savedUser) as AppUser;
    } catch {
      return null;
    }
  }
  
  export function registerUser(user: AppUser) {
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
  
  export function signInUser(user: AppUser) {
    window.localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        name: user.name,
        email: user.email,
      }),
    );
  }
  
  export function signOutUser() {
    window.localStorage.removeItem(SESSION_KEY);
  }