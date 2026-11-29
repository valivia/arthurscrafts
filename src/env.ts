import { defineEnvVars } from "@sveltejs/kit/env";
import * as v from "valibot";

export const variables = defineEnvVars({
    PUBLIC_EMAIL: {
        public: true,
        static: true,
        schema: v.pipe(
            v.string(),
            v.email(),
            v.transform((email) => {
                const LettersPerGroup = 3;
                const groupCount = email.length / LettersPerGroup + 1;

                let groups = [];
                for (let i = 0; i < groupCount; i++) {
                    const startPos = i * LettersPerGroup;
                    const endPos = startPos + LettersPerGroup;
                    let subString = email.substring(startPos, endPos);
                    if (i % 2 == 0) {
                        subString = subString.split("").reverse().join("");
                    }
                    groups.push(subString);
                }

                return groups;
            }),
        ),
    },
    PUBLIC_INSTAGRAM: { public: true, static: true },
});
