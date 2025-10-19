import { createContext, useContext, useState } from "react";

export const ProfileContext = createContext();

export default function ProfileProvider({ children }) {
  const [profileData, setProfileData] = useState(null);
  return (
    <ProfileContext.Provider value={{ profileData, setProfileData }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
