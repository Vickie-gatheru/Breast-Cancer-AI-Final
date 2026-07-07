import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Session, User } from "@supabase/supabase-js";

interface AuthState {
	user: User | null;
	session: Session | null;
	loading: boolean;
	error: string | null;
}

const initialState: AuthState = {
	user: { id: "demo-user", email: "demo@example.com" } as User,
	session: { user: { id: "demo-user", email: "demo@example.com" } as User } as Session,
	loading: false,
	error: null,
};

// No-op thunks for compatibility
export const checkSession = createAsyncThunk("auth/checkSession", async () => {
	return initialState.session;
});

export const signOut = createAsyncThunk("auth/signOut", async () => {
	// No-op
	return null;
});

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setSession(state, action: PayloadAction<Session | null>) {
			state.session = action.payload;
			state.user = action.payload?.user ?? null;
			state.loading = false;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(checkSession.pending, (state) => {
				state.loading = false;
			})
			.addCase(checkSession.fulfilled, (state, action) => {
				state.session = action.payload;
				state.user = action.payload?.user ?? null;
				state.loading = false;
			})
			.addCase(checkSession.rejected, (state, action) => {
				state.error = action.error.message || "Failed to check session";
				state.loading = false;
			})
			.addCase(signOut.fulfilled, (state) => {
				state.session = null;
				state.user = null;
			});
	},
});

export const { setSession } = authSlice.actions;
export default authSlice.reducer;
