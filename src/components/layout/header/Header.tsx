'use client'

import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import Marquee from '@/components/elements/marquee/Marquee'
import BurgerIcon from '@/components/icons/other/BurgerIcon'
import XIcon from '@/components/icons/other/XIcon'
import Cart from '@/components/templates/cart/Cart'
import Search from '@/components/templates/search/Search'
import { useHeader } from '@/hooks/components/layout/header/useHeader.hook'
import type { IHeaderMenu } from '@/shared/interfaces/api/menu/menu.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Header.module.scss'
import HeaderNavigation from './navigation/HeaderNavigation'

const Header: FC<IHeaderMenu> = ({ menu, marquee, search, cart }) => {
	const { isShow, index, toggle, onSelect } = useHeader()

	return (
		<header className={styles.header}>
			{marquee && (
				<Marquee
					className={styles.marquee}
					listClassName={styles.items}
					itemClassName={styles.item}
					marquee={marquee}
				/>
			)}
			<Container>
				<div className={styles.wrapper}>
					<button className={styles.trigger} onClick={toggle}>
						<BurgerIcon />
					</button>
					{menu && (
						<div
							className={formatClassName([
								styles.menu,
								isShow && styles.opened,
							])}
						>
							<div className={styles.head}>
								<div className={styles.heading}>Menu</div>
								<button className={styles.close} onClick={toggle}>
									<XIcon />
								</button>
							</div>
							<HeaderNavigation
								menu={menu}
								initialIndex={index}
								onClick={toggle}
								onSelect={onSelect}
							/>
						</div>
					)}
					<Logo className={styles.logo} />
					<div className={styles.box}>
						<Search search={search} />
						<Cart cart={cart} />
					</div>
				</div>
			</Container>
		</header>
	)
}

export default Header
