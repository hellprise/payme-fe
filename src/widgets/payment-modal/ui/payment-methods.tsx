import { Control } from 'react-hook-form'

import { cn } from '@/shared/lib/css'
import { FormControl, FormField, FormItem, FormLabel, Label, RadioGroup, RadioGroupItem } from '@/shared/ui'

import { PAYMENT_METHODS } from '../model/methods-data'

import type { InitPaymentFormValues } from './payment-modal'

interface PaymentMethodsProps {
	control: Control<InitPaymentFormValues>
}

export const PaymentMethods = ({ control }: PaymentMethodsProps) => {
	return (
		<FormField
			control={control}
			name="provider"
			render={({ field }) => (
				<FormItem>
					<FormLabel>Provider</FormLabel>
					<FormControl>
						<RadioGroup className="flex flex-col gap-y-2" value={field.value} onValueChange={field.onChange}>
							{PAYMENT_METHODS.map(method => {
								const isSelected = field.value === method.id

								return (
									<FormItem key={method.id}>
										<FormControl>
											<RadioGroupItem className="sr-only" value={method.id} id={method.id} />
										</FormControl>

										<Label
											htmlFor={method.id}
											className={cn(
												'cursor-pointer gap-4 rounded-xl border-2 p-4 transition-all duration-300',
												isSelected ? 'border-orange-500 bg-orange-50' : 'border-gray-200 bg-white hover:border-gray-300'
											)}
										>
											<span
												className={cn(
													'flex size-10 items-center justify-center rounded-lg transition-colors duration-300',
													isSelected ? 'bg-primary' : method.bgColor
												)}
											>
												<method.icon
													className={cn(
														'size-5 transition-colors duration-300',
														isSelected ? 'text-white' : method.textColor
													)}
												/>
											</span>

											<span className="flex-1">
												<p
													className={cn(
														'font-semibold transition-colors duration-300',
														isSelected ? 'text-orange-900' : 'text-gray-900'
													)}
												>
													{method.name}
												</p>
												<p
													className={cn(
														'mt-1 text-sm transition-colors duration-300',
														isSelected ? 'text-orange-700' : 'text-muted-foreground'
													)}
												>
													{method.description}
												</p>
											</span>
										</Label>
									</FormItem>
								)
							})}
						</RadioGroup>
					</FormControl>
				</FormItem>
			)}
		/>
	)
}
