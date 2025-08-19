export interface User {
  firstName: string;
  lastName: string;
}

export const formatName = (user: User): string => {
  return `${user.firstName} ${user.lastName}`;
};

export const user: User = {
  firstName: "Nguyễn Văn",
  lastName: "A",
};
