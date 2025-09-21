import * as React from "react";
import { useNavigate } from "react-router-dom";
import { SortDirection, User } from "../types";
import { usersApi } from "../api";

export const UsersList = () => {
  const [sortType, setSortType] = React.useState<SortDirection>("asc");

  const { data: users, isLoading } = usersApi.useGetUsersQuery();

  const sortedUsers = React.useMemo(() => {
    return [...(users ?? [])].sort((first, second) => {
      if (sortType === "asc") {
        return first.name.localeCompare(second.name);
      } else {
        return second.name.localeCompare(first.name);
      }
    });
  }, [users, sortType]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center justify-between">
        <div className="flex flex-row items-center">
          <button
            onClick={() => setSortType("asc")}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Asc
          </button>
          <button
            onClick={() => setSortType("desc")}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mx-2"
          >
            Desc
          </button>
        </div>
        <ul className="list-none">
          {sortedUsers.map((user) => (
            <UserListItem user={user} key={user.id} />
          ))}
        </ul>
      </div>
    </div>
  );
};

const UserListItem = React.memo(function UserListItem({
  user,
}: {
  user: User;
}) {
  const navigate = useNavigate();
  const handleUserClick = () => {
    navigate(user.id, { relative: "path" });
  };

  if (!user) {
    return null;
  }
  return (
    <li key={user.id} className="py-2" onClick={handleUserClick}>
      <span className="hover:underline cursor-pointer">{user.name}</span>
    </li>
  );
});
