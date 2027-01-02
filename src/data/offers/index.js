import { offer as offer0 } from "./staff-augmentation";
import { offer as offer1 } from "./managed-capacity";
import { offer as offer2 } from "./direct-hire";
import { offer as offer3 } from "./rpo";
import { offer as offer4 } from "./gcc-buildout";

export const offers = Object.fromEntries(
    [offer0, offer1, offer2, offer3, offer4].map(offer => [offer.slug, offer])
);
