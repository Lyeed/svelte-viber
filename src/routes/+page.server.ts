import type { Actions } from "./$types";
import { promptAction } from "$lib/actions/prompt.action";

export const actions: Actions = {
	default: promptAction
};
