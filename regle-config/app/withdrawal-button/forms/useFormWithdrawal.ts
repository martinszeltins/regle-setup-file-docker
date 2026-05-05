import { required, email } from '@regle/rules'

export const useFormWithdrawal = () => {
    const withdrawalFormRules = computed(() => {
        return {
            fullName:    { required },
            orderNumber: { required },
            email:       { required, email },
            reason:      { required },
        }
    })

    const { r$: withdrawalForm } = useRegle({
        fullName: '',
        orderNumber: '',
        email: '',
        reason: '',
    }, withdrawalFormRules, {})

    return {
        withdrawalForm,
    }
}
