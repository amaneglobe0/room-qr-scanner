import { useDispatch, useSelector } from "react-redux";
import {
  setRoom,
  setActiveTab,
  goBack,
  resetRoom,
  setAuthenticated,
} from "../features/app/appSlice";

export const useApp = () => {
  const dispatch        = useDispatch();
  const roomId          = useSelector((s) => s.app.roomId);
  const activeTab       = useSelector((s) => s.app.activeTab);
  const isAuthenticated = useSelector((s) => s.app.isAuthenticated);

  // Auth success — room + phone verified, app open karo
  const handleAuthSuccess = (verifiedRoom) => {
    dispatch(setAuthenticated(true));
    dispatch(setRoom(verifiedRoom));
  };

  const navigate    = (tab) => dispatch(setActiveTab(tab));
  const handleBack  = ()    => dispatch(goBack());
  const handleReset = ()    => dispatch(resetRoom());

  const roomLabel = roomId
    ? (isNaN(roomId) ? roomId : `Room #${roomId}`)
    : "";

  return {
    roomId,
    roomLabel,
    activeTab,
    isAuthenticated,
    handleAuthSuccess,
    navigate,
    handleBack,
    handleReset,
  };
};