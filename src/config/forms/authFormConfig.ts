import { AuthFormType, FormConfig } from '@/types/forms'

import { ROUTES } from '@/constants/routes'

import { authLocales } from '@/locales/authLocales'
import { startLocales } from '@/locales/startLocales'

type AuthFormConfigs = Record<
    AuthFormType,
    FormConfig
>

const authFormConfigs: AuthFormConfigs = {
    login: {
        fields: {
            email: {
                type: 'email',
                label: authLocales.common.emailLabel,
                placeholder: 'name@example.com',
                required: true
            },
            password: {
                type: 'password',
                label: authLocales.common.passwordLabel,

                placeholder: '••••••••',
                required: true
            },
            remember: {
                type: 'checkbox',
                label: 'auth.login.rememberMe',
                required: false
            }
        },
        buttons: {
            primary: {
                label: authLocales.login.loginButton,
                loadingLabel: authLocales.login.loggingInButton
            }
        },
        links: [
            {
                label: authLocales.login.forgotPasswordLink,
                href: ROUTES.FORGOT_PASSWORD
            }
        ]
    },

    signup: {
        fields: {
            firstName: {
                type: 'text',
                label: authLocales.signup.firstNameLabel,
                placeholder: authLocales.signup.firstNamePlaceholder,
                required: true
            },
            lastName: {
                type: 'text',
                label: authLocales.signup.lastNameLabel,
                placeholder: authLocales.signup.lastNamePlaceholder,
                required: true
            },
            email: {
                type: 'email',
                label: authLocales.common.emailLabel,
                placeholder: 'name@example.com',
                required: true
            },
            password: {
                type: 'password',
                label: authLocales.common.passwordLabel,

                placeholder: '••••••••',
                required: true,
                description: 'auth.signup.passwordDescription'
            },
            confirmPassword: {
                type: 'password',
                label: authLocales.signup.confirmPasswordLabel,
                placeholder: '••••••••',
                required: true
            },
            acceptTerms: {
                type: 'checkbox',
                label: authLocales.signup.acceptTerms,
                required: true
            },
            acceptReminderEmails: {
                type: 'checkbox',
                label: authLocales.signup.acceptReminderEmails
            }
        },
        buttons: {
            primary: {
                label: authLocales.signup.signupButton,
                loadingLabel: authLocales.signup.signingUpButton
            }
        },
        links: [
            {
                label: authLocales.signup.loginLink,
                href: ROUTES.LOGIN
            }
        ]
    },

    upgradeGuest: {
        fields: {
            email: {
                type: 'email',
                label: authLocales.common.emailLabel,
                placeholder: 'name@example.com',
                required: true
            },
            password: {
                type: 'password',
                label: authLocales.common.passwordLabel,
                placeholder: '••••••••',
                required: true,
                description: 'auth.signup.passwordDescription'
            },
            acceptTerms: {
                type: 'checkbox',
                label: authLocales.signup.acceptTerms,
                required: true
            },
            acceptReminderEmails: {
                type: 'checkbox',
                label: authLocales.signup.acceptReminderEmails
            }
        },
        buttons: {
            primary: {
                label: startLocales.save.submit,
                loadingLabel: startLocales.save.submit
            }
        }
    },

    forgotPassword: {
        fields: {
            email: {
                type: 'email',
                label: authLocales.common.emailLabel,
                placeholder: 'name@example.com',
                required: true
            }
        },
        buttons: {
            primary: {
                label: authLocales.forgotPassword.submitButton,
                loadingLabel: authLocales.forgotPassword.sendingButton
            }
        },
        links: [
            {
                label: authLocales.common.backButton,
                href: ROUTES.LOGIN
            }
        ]
    },

    verifyResetCode: {
        fields: {
            otp: {
                type: 'otp',
                label: authLocales.resetPassword.codeLabel,
                placeholder: '123456',
                maxLength: 6,
                autoComplete: 'one-time-code',
                required: true
            }
        },
        buttons: {
            primary: {
                label: authLocales.resetPassword.verifyButton,
                loadingLabel: authLocales.resetPassword.verifyingButton
            }
        }
    },

    resetPassword: {
        fields: {
            password: {
                type: 'password',
                label: authLocales.resetPassword.passwordLabel,
                placeholder: '••••••••',
                required: true
            },
            confirmPassword: {
                type: 'password',
                label: authLocales.resetPassword.confirmPasswordLabel,
                placeholder: '••••••••',
                required: true
            }
        },
        buttons: {
            primary: {
                label: authLocales.resetPassword.submitButton,
                loadingLabel: authLocales.resetPassword.resettingButton
            }
        }
    }
}

export default authFormConfigs
