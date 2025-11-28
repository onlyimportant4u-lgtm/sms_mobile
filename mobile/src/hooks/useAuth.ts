import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { setCredentials, logout } from '../store/slices/authSlice';

export const useAuth = () => {
  const auth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch<AppDispatch>();

  return {
    ...auth,
    login: (user: any, token: string) => dispatch(setCredentials({ user, token })),
    logout: () => dispatch(logout()),
  };
};

