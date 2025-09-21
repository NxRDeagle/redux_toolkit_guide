import { AppThunk } from "../../../shared/redux";
import { usersApi } from "../api";
import { UserId } from "../types";

export const deleteUser =
  (userId: UserId): AppThunk<Promise<void>> =>
  async (dispatch, _getState, { router }) => {
    await dispatch(usersApi.endpoints.deleteUser.initiate(userId)).unwrap();

    await router.navigate("/users");

    dispatch(usersApi.util.invalidateTags([{ type: "Users", id: "LIST" }]));
  };
