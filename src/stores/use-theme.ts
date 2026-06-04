import { createSelectors, createWithPersist } from "@/utils/zustand";

export interface ThemeState {
	mode: "light" | "dark";
}

const applyTheme = (mode: "light" | "dark") => {
	const root = document.documentElement;
	root.classList.toggle("dark", mode === "dark");
	root.classList.toggle("light", mode === "light");
	return true;
};

const getInitialState = (): ThemeState => ({
	mode: "light",
});

export const useTheme = createSelectors(
	createWithPersist(getInitialState, {
		name: "theme-storage",
		onRehydrateStorage: () => (state) => {
			if (state) {
				const _toggleTheme = () => applyTheme(state.mode);

				if (!document.startViewTransition) _toggleTheme;
				else document.startViewTransition(_toggleTheme);
			}
		},
	})
);

const set = useTheme.setState;
const get = useTheme.getState;

export const themeActions = {
	toggleTheme() {
		const newMode = get().mode === "light" ? "dark" : "light";
		const _toggleTheme = () => applyTheme(newMode);

		if (!document.startViewTransition) _toggleTheme;
		else document.startViewTransition(_toggleTheme);

		set((state) => {
			state.mode = newMode;
		});
	},
};
