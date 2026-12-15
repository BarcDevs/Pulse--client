import {
    LOGO_PATH,
    SCHEMA_KEY,
    SCHEMA_ORG_CONTEXT,
    SCHEMA_TYPE,
    SITE_LANGUAGES
} from '@/constants/structuredData'

import config from '@/config'
import { APP_DESCRIPTION } from '@/config/appMetadata'
import { appSettings } from '@/config/appSettings'

/** Organization and WebSite for search engines, built only from facts the
 * site already states (name, address, logo, support email, description):
 * no ratings, prices or postal address, since the site shows none */
export const getSiteStructuredData = () => {
    const { appDomain } = config
    const organizationId = `${appDomain}/#organization`

    return {
        [SCHEMA_KEY.context]: SCHEMA_ORG_CONTEXT,
        [SCHEMA_KEY.graph]: [
            {
                [SCHEMA_KEY.type]: SCHEMA_TYPE.organization,
                [SCHEMA_KEY.id]: organizationId,
                name: appSettings.brandName,
                url: appDomain,
                logo: `${appDomain}${LOGO_PATH}`,
                email: appSettings.supportEmail
            },
            {
                [SCHEMA_KEY.type]: SCHEMA_TYPE.webSite,
                [SCHEMA_KEY.id]: `${appDomain}/#website`,
                name: appSettings.brandName,
                url: appDomain,
                description: APP_DESCRIPTION,
                inLanguage: SITE_LANGUAGES,
                publisher: { [SCHEMA_KEY.id]: organizationId }
            }
        ]
    }
}
