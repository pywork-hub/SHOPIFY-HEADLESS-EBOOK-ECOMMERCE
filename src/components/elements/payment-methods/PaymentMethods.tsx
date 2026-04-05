import AmericanExpressIcon from '@/components/icons/payment-methods/AmericanExpressIcon'
import ApplePayIcon from '@/components/icons/payment-methods/ApplePayIcon'
import DinersClubCardIcon from '@/components/icons/payment-methods/DinersClubCardIcon'
import DiscoverCardIcon from '@/components/icons/payment-methods/DiscoverCardIcon'
import GooglePayIcon from '@/components/icons/payment-methods/GooglePayIcon'
import JCBCardIcon from '@/components/icons/payment-methods/JCBCardIcon'
import MasterCardIcon from '@/components/icons/payment-methods/MasterCardIcon'
import PayPalIcon from '@/components/icons/payment-methods/PayPalIcon'
import VisaCardIcon from '@/components/icons/payment-methods/VisaCardIcon'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { FC } from 'react'

const PaymentMethods: FC<IClassName> = ({ className }) => {
	return (
		<ul className={className}>
			<li>
				<ApplePayIcon />
			</li>
			<li>
				<GooglePayIcon />
			</li>
			<li>
				<PayPalIcon />
			</li>
			<li>
				<VisaCardIcon />
			</li>
			<li>
				<MasterCardIcon />
			</li>
			<li>
				<AmericanExpressIcon />
			</li>
			<li>
				<DiscoverCardIcon />
			</li>
			<li>
				<DinersClubCardIcon />
			</li>
			<li>
				<JCBCardIcon />
			</li>
		</ul>
	)
}

export default PaymentMethods
