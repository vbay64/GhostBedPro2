<?php
/*
Template Name: GB Product TEST FILE ONLY
 * The template for displaying all pages
 * TEST FILE, DO NOT USE FOR PRODUCTION
 *
 * @package Neve
 * @since   1.0.0
 */

 //add code here to check for coupon type, whether its whole or percentage discount

		get_header();
		//the gb
		$main_twn = wc_get_product( 90 ); //twin
		$main_txl = wc_get_product( 83 ); //twin xl
		$main_fll = wc_get_product( 118 ); //full
		$main_qnn = wc_get_product( 146 ); //queen
		$main_kng = wc_get_product( 132 ); //king
		$main_ckg = wc_get_product( 104 ); //cal king

		//the luxe
		$luxe_twn = wc_get_product( 168 ); //twin
		$luxe_txl = wc_get_product( 170 ); //twin xl
		$luxe_fll = wc_get_product( 171 ); //full
		$luxe_qnn = wc_get_product( 172 ); //queen
		$luxe_kng = wc_get_product( 173 ); //king
		$luxe_ckg = wc_get_product( 174 ); //cal king

		//the flex
		$flex_twn = wc_get_product( 220 ); //twin
		$flex_txl = wc_get_product( 222 ); //twin xl
		$flex_fll = wc_get_product( 223 ); //full
		$flex_qnn = wc_get_product( 224 ); //queen
		$flex_kng = wc_get_product( 225 ); //king
		$flex_ckg = wc_get_product( 226 ); //cal king

		//the matrix
		$mtrx_twn = wc_get_product( 266 ); //twin
		$mtrx_txl = wc_get_product( 267 ); //twin xl
		$mtrx_fll = wc_get_product( 268 ); //full
		$mtrx_qnn = wc_get_product( 269 ); //queen
		$mtrx_kng = wc_get_product( 270 ); //king
		$mtrx_ckg = wc_get_product( 271 ); //cal king

		//coupons
		$main_coupon1 = get_coupon_code('90');
		$main_coupon2 = get_coupon_code('83');
		$main_coupon3 = get_coupon_code('118');
		$main_coupon4 = get_coupon_code('146');
		$main_coupon5 = get_coupon_code('132');
		$main_coupon6 = get_coupon_code('104');
		$main_coupon7 = get_coupon_code('2x83');

		$luxe_coupon1 = get_coupon_code('168');
		$luxe_coupon2 = get_coupon_code('170');
		$luxe_coupon3 = get_coupon_code('171');
		$luxe_coupon4 = get_coupon_code('172');
		$luxe_coupon5 = get_coupon_code('173');
		$luxe_coupon6 = get_coupon_code('174');
		$luxe_coupon7 = get_coupon_code('2x170');

		$flex_coupon1 = get_coupon_code('220');
		$flex_coupon2 = get_coupon_code('222');
		$flex_coupon3 = get_coupon_code('223');
		$flex_coupon4 = get_coupon_code('224');
		$flex_coupon5 = get_coupon_code('225');
		$flex_coupon6 = get_coupon_code('226');
		$flex_coupon7 = get_coupon_code('2x222');

		$mtrx_coupon1 = get_coupon_code( '266' );
		$mtrx_coupon2 = get_coupon_code( '267' );
		$mtrx_coupon3 = get_coupon_code( '268' );
		$mtrx_coupon4 = get_coupon_code( '269' );
		$mtrx_coupon5 = get_coupon_code( '270' );
		$mtrx_coupon6 = get_coupon_code( '271' );
		$mtrx_coupon7 = get_coupon_code( '2x267' );

		//coupon values
		$main_coupon_value1 = get_coupon_value('90');
		$main_coupon_value2 = get_coupon_value('83');
		$main_coupon_value3 = get_coupon_value('118');
		$main_coupon_value4 = get_coupon_value('146');
		$main_coupon_value5 = get_coupon_value('132');
		$main_coupon_value6 = get_coupon_value('104');
		$main_coupon_value7 = get_coupon_value('2x83');

		$luxe_coupon_value1 = get_coupon_value('168');
		$luxe_coupon_value2 = get_coupon_value('170');
		$luxe_coupon_value3 = get_coupon_value('171');
		$luxe_coupon_value4 = get_coupon_value('172');
		$luxe_coupon_value5 = get_coupon_value('173');
		$luxe_coupon_value6 = get_coupon_value('174');
		$luxe_coupon_value7 = get_coupon_value('2x170');

		$flex_coupon_value1 = get_coupon_value('220');
		$flex_coupon_value2 = get_coupon_value('222');
		$flex_coupon_value3 = get_coupon_value('223');
		$flex_coupon_value4 = get_coupon_value('224');
		$flex_coupon_value5 = get_coupon_value('225');
		$flex_coupon_value6 = get_coupon_value('226');
		$flex_coupon_value7 = get_coupon_value('2x222');

		$mtrx_coupon_value1 = get_coupon_value('266');
		$mtrx_coupon_value2 = get_coupon_value('267');
		$mtrx_coupon_value3 = get_coupon_value('268');
		$mtrx_coupon_value4 = get_coupon_value('269');
		$mtrx_coupon_value5 = get_coupon_value('270');
		$mtrx_coupon_value6 = get_coupon_value('271');
		$mtrx_coupon_value7 = get_coupon_value('2x267');

		//coupon free item amount
		$main_coupon_free_item_amount_1 = get_coupon_free_item_amount((string)$main_coupon1);
		$main_coupon_free_item_amount_2 = get_coupon_free_item_amount((string)$main_coupon2);
		$main_coupon_free_item_amount_3 = get_coupon_free_item_amount((string)$main_coupon3);
		$main_coupon_free_item_amount_4 = get_coupon_free_item_amount((string)$main_coupon4);
		$main_coupon_free_item_amount_5 = get_coupon_free_item_amount((string)$main_coupon5);
		$main_coupon_free_item_amount_6 = get_coupon_free_item_amount((string)$main_coupon6);
		$main_coupon_free_item_amount_7 = get_coupon_free_item_amount((string)$main_coupon7);

		$luxe_coupon_free_item_amount_1 = get_coupon_free_item_amount((string)$luxe_coupon1);
		$luxe_coupon_free_item_amount_2 = get_coupon_free_item_amount((string)$luxe_coupon2);
		$luxe_coupon_free_item_amount_3 = get_coupon_free_item_amount((string)$luxe_coupon3);
		$luxe_coupon_free_item_amount_4 = get_coupon_free_item_amount((string)$luxe_coupon4);
		$luxe_coupon_free_item_amount_5 = get_coupon_free_item_amount((string)$luxe_coupon5);
		$luxe_coupon_free_item_amount_6 = get_coupon_free_item_amount((string)$luxe_coupon6);
		$luxe_coupon_free_item_amount_7 = get_coupon_free_item_amount((string)$luxe_coupon7);

		$flex_coupon_free_item_amount_1 = get_coupon_free_item_amount((string)$flex_coupon1);
		$flex_coupon_free_item_amount_2 = get_coupon_free_item_amount((string)$flex_coupon2);
		$flex_coupon_free_item_amount_3 = get_coupon_free_item_amount((string)$flex_coupon3);
		$flex_coupon_free_item_amount_4 = get_coupon_free_item_amount((string)$flex_coupon4);
		$flex_coupon_free_item_amount_5 = get_coupon_free_item_amount((string)$flex_coupon5);
		$flex_coupon_free_item_amount_6 = get_coupon_free_item_amount((string)$flex_coupon6);
		$flex_coupon_free_item_amount_7 = get_coupon_free_item_amount((string)$flex_coupon7);

		$mtrx_coupon_free_item_amount_1 = get_coupon_free_item_amount((string)$mtrx_coupon1);
		$mtrx_coupon_free_item_amount_2 = get_coupon_free_item_amount((string)$mtrx_coupon2);
		$mtrx_coupon_free_item_amount_3 = get_coupon_free_item_amount((string)$mtrx_coupon3);
		$mtrx_coupon_free_item_amount_4 = get_coupon_free_item_amount((string)$mtrx_coupon4);
		$mtrx_coupon_free_item_amount_5 = get_coupon_free_item_amount((string)$mtrx_coupon5);
		$mtrx_coupon_free_item_amount_6 = get_coupon_free_item_amount((string)$mtrx_coupon6);
		$mtrx_coupon_free_item_amount_7 = get_coupon_free_item_amount((string)$mtrx_coupon7);


		//coupon free item amount VALUE
		$main_coupon_free_item_amount_value1 = get_coupon_free_item_amount_value((string)$main_coupon1);
		$main_coupon_free_item_amount_value2 = get_coupon_free_item_amount_value((string)$main_coupon2);
		$main_coupon_free_item_amount_value3 = get_coupon_free_item_amount_value((string)$main_coupon3);
		$main_coupon_free_item_amount_value4 = get_coupon_free_item_amount_value((string)$main_coupon4);
		$main_coupon_free_item_amount_value5 = get_coupon_free_item_amount_value((string)$main_coupon5);
		$main_coupon_free_item_amount_value6 = get_coupon_free_item_amount_value((string)$main_coupon6);
		$main_coupon_free_item_amount_value7 = get_coupon_free_item_amount_value((string)$main_coupon7);

		$luxe_coupon_free_item_amount_value1 = get_coupon_free_item_amount_value((string)$luxe_coupon1);
		$luxe_coupon_free_item_amount_value2 = get_coupon_free_item_amount_value((string)$luxe_coupon2);
		$luxe_coupon_free_item_amount_value3 = get_coupon_free_item_amount_value((string)$luxe_coupon3);
		$luxe_coupon_free_item_amount_value4 = get_coupon_free_item_amount_value((string)$luxe_coupon4);
		$luxe_coupon_free_item_amount_value5 = get_coupon_free_item_amount_value((string)$luxe_coupon5);
		$luxe_coupon_free_item_amount_value6 = get_coupon_free_item_amount_value((string)$luxe_coupon6);
		$luxe_coupon_free_item_amount_value7 = get_coupon_free_item_amount_value((string)$luxe_coupon7);

		$flex_coupon_free_item_amount_value1 = get_coupon_free_item_amount_value((string)$flex_coupon1);
		$flex_coupon_free_item_amount_value2 = get_coupon_free_item_amount_value((string)$flex_coupon2);
		$flex_coupon_free_item_amount_value3 = get_coupon_free_item_amount_value((string)$flex_coupon3);
		$flex_coupon_free_item_amount_value4 = get_coupon_free_item_amount_value((string)$flex_coupon4);
		$flex_coupon_free_item_amount_value5 = get_coupon_free_item_amount_value((string)$flex_coupon5);
		$flex_coupon_free_item_amount_value6 = get_coupon_free_item_amount_value((string)$flex_coupon6);
		$flex_coupon_free_item_amount_value7 = get_coupon_free_item_amount_value((string)$flex_coupon7);

		$mtrx_coupon_free_item_amount_value1 = get_coupon_free_item_amount_value((string)$mtrx_coupon1);
		$mtrx_coupon_free_item_amount_value2 = get_coupon_free_item_amount_value((string)$mtrx_coupon2);
		$mtrx_coupon_free_item_amount_value3 = get_coupon_free_item_amount_value((string)$mtrx_coupon3);
		$mtrx_coupon_free_item_amount_value4 = get_coupon_free_item_amount_value((string)$mtrx_coupon4);
		$mtrx_coupon_free_item_amount_value5 = get_coupon_free_item_amount_value((string)$mtrx_coupon5);
		$mtrx_coupon_free_item_amount_value6 = get_coupon_free_item_amount_value((string)$mtrx_coupon6);
		$mtrx_coupon_free_item_amount_value7 = get_coupon_free_item_amount_value((string)$mtrx_coupon7);

		//use this to determine if we are running a percentage sale discount,
		//if we are, then all of the coupons for every size will return the same codes/values
		//so for simplicity, we're only ever gonna check the first coupon code
		//this variable will hold a true or false value
		//true if the first coupon code returns a discount value of 'percentage'
		//else, false
		$coupon = new WC_Coupon($main_coupon1);
		$sale_is_percent = $coupon->is_type( 'percent' );

$container_class = apply_filters( 'neve_container_class_filter', 'container', 'blog-archive' );
?>

<div class="<?php echo esc_attr( $container_class ); ?> single-page-container">
<!-- CLASS BED OOP FUNCTIONALITY FOR RETRIEVING AND RETURNING PRICES + IDs -->
<script>
				//for testing only, remove when live
				//testing object
			var accessories = {
				PILLOW: 1,
				SHEETS: 2,
				SHEETSG: 3,
				PROTECTOR: 4,
				ADJUSTABLE: 5,
				FOUNDATION: 6,
				WSHIRT: 7,
				BSHIRT: 8,
				BRACKET: 9,
				LEGS: 10,
				PILLOWF: 11,
				PILLOWS: 12,
				properties: {
	/*pillow*/		1: {id: 64},
	/*sheets*/		2: {twin: 185, twinxl: 187, full: 188, queen: 189, king: 190, calking: 191, splitking: 192},
	/*sheets,grey*/ 3: {twin: 193, twinxl: 195, full: 196, queen: 197, king: 198, calking: 199, splitking: 200},
 /*protector*/	4: {twin: 161, twinxl: 163, full: 164, queen: 165, king: 166, calking: 167, splitking: 163},
	/*adjustable*/	5: {twin: "", twinxl: 175, full:"", queen: 177, king: "2x175", calking: "", splitking: "2x175"},
	/*foundation*/	6: {twin: 97, twinxl: 76, full: 125, queen: 153, king: 139, calking: 111, splitking: 139},
	/*white shirt*/	7: {small: 207, medium: 205, large: 208, xlarge: 209},
	/*black shirt*/	8: {xsmall: 260, small: 262, medium: 263, large: 264, xlarge: 265},
	/*brackets*/	9: {id: 201},
	/*legs*/	10: {id: 203},
	/*fdownpillow*/11: {id:63191},
	/*shredpillow*/12: {id:92059}
				},
				prices: {
					/*pillow*/		1: {price: 85},
					/*sheets*/		2: {twin: Number('<?php echo wc_get_product( 185 )->get_regular_price(); ?>'),
																					twinxl: Number('<?php echo wc_get_product( 187 )->get_regular_price(); ?>'),
																					full: Number('<?php echo wc_get_product( 188 )->get_regular_price(); ?>'),
																					queen: Number('<?php echo wc_get_product( 189 )->get_regular_price(); ?>'),
																					king: Number('<?php echo wc_get_product( 190 )->get_regular_price(); ?>'),
																					calking: Number('<?php echo wc_get_product( 191 )->get_regular_price(); ?>'),
																					splitking: Number('<?php echo wc_get_product( 192 )->get_regular_price(); ?>')
																				},
					/*sheets,grey*/ 3:{twin: Number('<?php echo wc_get_product( 193 )->get_regular_price(); ?>'),
																								twinxl: Number('<?php echo wc_get_product( 195 )->get_regular_price(); ?>'),
																								full: Number('<?php echo wc_get_product( 196 )->get_regular_price(); ?>'),
																								queen: Number('<?php echo wc_get_product( 197 )->get_regular_price(); ?>'),
																								king: Number('<?php echo wc_get_product( 198 )->get_regular_price(); ?>'),
																								calking: Number('<?php echo wc_get_product( 199 )->get_regular_price(); ?>'),
																								splitking: Number('<?php echo wc_get_product( 200 )->get_regular_price(); ?>')
																							},
					/*protector*/	4: {twin: Number('<?php echo wc_get_product( 161 )->get_regular_price(); ?>'),
																							twinxl: Number('<?php echo wc_get_product( 163 )->get_regular_price(); ?>'),
																							full: Number('<?php echo wc_get_product( 164 )->get_regular_price(); ?>'),
																							queen: Number('<?php echo wc_get_product( 165 )->get_regular_price(); ?>'),
																							king: Number('<?php echo wc_get_product( 166 )->get_regular_price(); ?>'),
																							calking: Number('<?php echo wc_get_product( 167 )->get_regular_price(); ?>'),
																							splitking: Number('<?php echo wc_get_product( 163 )->get_regular_price(); ?>')
																						},
					/*adjustable*/	5: {twinxl: Number('<?php echo wc_get_product( 175 )->get_regular_price(); ?>'),
																								queen: Number('<?php echo wc_get_product( 177 )->get_regular_price(); ?>'),
																								king: Number('<?php echo 2*(wc_get_product( 175 )->get_regular_price()); ?>'),
																								splitking: Number('<?php echo 2*(wc_get_product( 175 )->get_regular_price()); ?>')
																							},
					/*foundation*/	6: {twin: Number('<?php echo wc_get_product( 97 )->get_regular_price(); ?>'),
																								twinxl: Number('<?php echo wc_get_product( 76 )->get_regular_price(); ?>'),
																								full: Number('<?php echo wc_get_product( 125 )->get_regular_price(); ?>'),
																								queen: Number('<?php echo wc_get_product( 153 )->get_regular_price(); ?>'),
																								king: Number('<?php echo wc_get_product( 139 )->get_regular_price(); ?>'),
																								calking: Number('<?php echo wc_get_product( 111 )->get_regular_price(); ?>'),
																								splitking: Number('<?php echo wc_get_product( 139 )->get_regular_price(); ?>')
																							},
					/*white shirt*/	7: {small: Number('<?php echo wc_get_product( 207 )->get_regular_price(); ?>'),
																									medium: Number('<?php echo wc_get_product( 205 )->get_regular_price(); ?>'),
																									large: Number('<?php echo wc_get_product( 208 )->get_regular_price(); ?>'),
																									xlarge: Number('<?php echo wc_get_product( 209 )->get_regular_price(); ?>'),
																								},
					/*black shirt*/	8: {xsmall: Number('<?php echo wc_get_product( 260 )->get_regular_price(); ?>'),
																									small: Number('<?php echo wc_get_product( 262 )->get_regular_price(); ?>'),
																									medium: Number('<?php echo wc_get_product( 263 )->get_regular_price(); ?>'),
																									large: Number('<?php echo wc_get_product( 264 )->get_regular_price(); ?>'),
																									xlarge: Number('<?php echo wc_get_product( 265 )->get_regular_price(); ?>'),
																								},
					/*brackets*/				9: {price: Number('<?php echo wc_get_product( 201 )->get_regular_price(); ?>')},
					/*legs*/								10: {price: Number('<?php echo wc_get_product( 203 )->get_regular_price(); ?>')},
					/*pillowf*/		11: {price: 85},
					/*pillows*/		12: {price: 170}
				}
			};

			class Bed {
				constructor(bedType){
					this.bedType = bedType;
					//this will either be true or false
					this.discountType = <?php echo $sale_is_percent; ?> ;
					if (this.bedType == 1) //the ghostbed
					{
						this.twin = Number('<?php echo $main_twn->get_regular_price(); ?>');
						this.twinxl = Number('<?php echo $main_txl->get_regular_price(); ?>');
						this.full = Number('<?php echo $main_fll->get_regular_price(); ?>');
						this.queen = Number('<?php echo $main_qnn->get_regular_price(); ?>');
						this.king = Number('<?php echo $main_kng->get_regular_price(); ?>');
						this.cking = Number('<?php echo $main_ckg->get_regular_price(); ?>');
					}
					else if (this.bedType == 2) { //the luxe
						this.twin = Number('<?php echo $luxe_twn->get_regular_price(); ?>');
						this.twinxl = Number('<?php echo $luxe_txl->get_regular_price(); ?>');
						this.full = Number('<?php echo $luxe_fll->get_regular_price(); ?>');
						this.queen = Number('<?php echo $luxe_qnn->get_regular_price(); ?>');
						this.king = Number('<?php echo $luxe_kng->get_regular_price(); ?>');
						this.cking = Number('<?php echo $luxe_ckg->get_regular_price(); ?>');
					}
					else if (this.bedType == 3) { //the flex
						this.twin = Number('<?php echo $flex_twn->get_regular_price(); ?>');
						this.twinxl = Number('<?php echo $flex_txl->get_regular_price(); ?>');
						this.full = Number('<?php echo $flex_fll->get_regular_price(); ?>');
						this.queen = Number('<?php echo $flex_qnn->get_regular_price(); ?>');
						this.king = Number('<?php echo $flex_kng->get_regular_price(); ?>');
						this.cking = Number('<?php echo $flex_ckg->get_regular_price(); ?>');
					}
					else if (this.bedType == 4) { //the matrix
						this.twin = Number('<?php echo $mtrx_twn->get_regular_price(); ?>');
						this.twinxl = Number('<?php echo $mtrx_txl->get_regular_price(); ?>');
						this.full = Number('<?php echo $mtrx_fll->get_regular_price(); ?>');
						this.queen = Number('<?php echo $mtrx_qnn->get_regular_price(); ?>');
						this.king = Number('<?php echo $mtrx_kng->get_regular_price(); ?>');
						this.cking = Number('<?php echo $mtrx_ckg->get_regular_price(); ?>');
					}
				}
				//Spring Sale! $100 Off + 2 Free Pillow ($270 Value)
				getPromoMessage (sizeCategory, value, free_item_amount, free_item_amount_value){
					var freeItem = '';
					if (this.bedType == 1) //the ghostbed
					{
						freeItem = sizeCategory == 1 ? <?php echo get_free_item_type($main_coupon1); ?>
						: sizeCategory == 2 ? <?php echo get_free_item_type($main_coupon2); ?>
						: sizeCategory == 3 ? <?php echo get_free_item_type($main_coupon3); ?>
						: sizeCategory == 4 ? <?php echo get_free_item_type($main_coupon4); ?>
						: sizeCategory == 5 ? <?php echo get_free_item_type($main_coupon5); ?>
						: sizeCategory == 6 ? <?php echo get_free_item_type($main_coupon6); ?>
						: sizeCategory == 7 ? <?php echo get_free_item_type($main_coupon7); ?>
						: <?php echo get_free_item_type($main_coupon4); ?> ;
					}
					else if (this.bedType == 2) //ghostbed luxe
					{
						freeItem = sizeCategory == 1 ? <?php echo get_free_item_type($luxe_coupon1); ?>
						: sizeCategory == 2 ? <?php echo get_free_item_type($luxe_coupon2); ?>
						: sizeCategory == 3 ? <?php echo get_free_item_type($luxe_coupon3); ?>
						: sizeCategory == 4 ? <?php echo get_free_item_type($luxe_coupon4); ?>
						: sizeCategory == 5 ? <?php echo get_free_item_type($luxe_coupon5); ?>
						: sizeCategory == 6 ? <?php echo get_free_item_type($luxe_coupon6); ?>
						: sizeCategory == 7 ? <?php echo get_free_item_type($luxe_coupon7); ?>
						: <?php echo get_free_item_type($luxe_coupon4); ?> ;
					}
					else if (this.bedType == 3) //ghostbed flex
					{
						freeItem = sizeCategory == 1 ? <?php echo get_free_item_type($flex_coupon1); ?>
						: sizeCategory == 2 ? <?php echo get_free_item_type($flex_coupon2); ?>
						: sizeCategory == 3 ? <?php echo get_free_item_type($flex_coupon3); ?>
						: sizeCategory == 4 ? <?php echo get_free_item_type($flex_coupon4); ?>
						: sizeCategory == 5 ? <?php echo get_free_item_type($flex_coupon5); ?>
						: sizeCategory == 6 ? <?php echo get_free_item_type($flex_coupon6); ?>
						: sizeCategory == 7 ? <?php echo get_free_item_type($flex_coupon7); ?>
						: <?php echo get_free_item_type($flex_coupon4); ?> ;
					}
					else if (this.bedType == 4) //ghostbed matrix
					{
						freeItem = sizeCategory == 1 ? <?php echo get_free_item_type($mtrx_coupon1); ?>
							: sizeCategory == 2 ? <?php echo get_free_item_type($mtrx_coupon2); ?>
							: sizeCategory == 3 ? <?php echo get_free_item_type($mtrx_coupon3); ?>
							: sizeCategory == 4 ? <?php echo get_free_item_type($mtrx_coupon4); ?>
							: sizeCategory == 5 ? <?php echo get_free_item_type($mtrx_coupon5); ?>
							: sizeCategory == 6 ? <?php echo get_free_item_type($mtrx_coupon6); ?>
							: sizeCategory == 7 ? <?php echo get_free_item_type($mtrx_coupon7); ?>
							: <?php echo get_free_item_type($mtrx_coupon4); ?> ;
					}
					//TEMPORARY, ADD BACK AFTER THE FLASH SALE IS OVER
				//	return "<b>"+<?php //echo get_sale_name();?> + "</b><br>" + "$" + (value + free_item_amount_value) + " in Savings: " + "$" + value + " Off + "+ free_item_amount +" Free " + freeItem ;
					return "<b>"+<?php echo get_sale_name();?> + "</b><br>" + "25% OFF <b>EVERYTHING!</b>" ;
				}

				//first parameter indicates which accessory, second indicates which size
				//pass a 0 for size category if calling for pillow, as pillow does not depend on bed size
				//accessoryCategory ranges from 1 - 5, size category ranges from 1 - 7
				getAccessoryPrice(accessoryCategory, sizeCategory){
					return sizeCategory == 1 ? accessories.prices[accessoryCategory].twin
			         : sizeCategory == 2 ? accessories.prices[accessoryCategory].twinxl
												: sizeCategory == 3 ? accessories.prices[accessoryCategory].full
												: sizeCategory == 4 ? accessories.prices[accessoryCategory].queen
												: sizeCategory == 5 ? accessories.prices[accessoryCategory].king
			         : sizeCategory == 6 ? accessories.prices[accessoryCategory].calking
					 						: sizeCategory == 7 ? accessories.prices[accessoryCategory].splitking
			         : accessories.prices[accessoryCategory].price ;
				}
				getAccessoryPrice_shirt(shirtType, size){
						var price = 0;
						var index ;
						if (shirtType == 1)
						{
							index = 7 ;
							price = size == 2 ? accessories.prices[index].small
													: size == 3 ? accessories.prices[index].medium
													: size == 4 ? accessories.prices[index].large
													: size == 5 ? accessories.prices[index].xlarge
													: accessories.prices[index].medium ;
						}
						else {
							index = 8 ;
							price = size == 1 ? accessories.prices[index].xsmall
													: size == 2 ? accessories.prices[index].small
													: size == 3 ? accessories.prices[index].medium
													: size == 4 ? accessories.prices[index].large
													: size == 5 ? accessories.prices[index].xlarge
													: accessories.prices[index].medium ;
						}
						return price ;
				}

				// for brackets or legs
				// brackets = 9
				// legs = 10
						getAccessoryPrice_other(itemType){
							return itemType == 9 ? accessories.prices[itemType].price
			         : accessories.prices[accessoryCategory].price;
						}

				//first parameter indicates which accessory, second indicates which size
				//pass a 0 for size category if calling for pillow, as pillow does not depend on bed size
				//accessoryCategory ranges from 1 - 5, size category ranges from 1 - 7
					getAccessoryID(accessoryCategory, sizeCategory){
					return sizeCategory == 1 ? accessories.properties[accessoryCategory].twin
					: sizeCategory == 2 ? accessories.properties[accessoryCategory].twinxl
					: sizeCategory == 3 ? accessories.properties[accessoryCategory].full
					: sizeCategory == 4 ? accessories.properties[accessoryCategory].queen
					: sizeCategory == 5 ? accessories.properties[accessoryCategory].king
					: sizeCategory == 6 ? accessories.properties[accessoryCategory].calking
					: sizeCategory == 7 ? accessories.properties[accessoryCategory].splitking
					: accessories.properties[accessoryCategory].id ;
					}

					getAccessoryID_shirt(shirtType, size){
						var id = 0;
						var index = '';
						if (shirtType == 1)
						{
							index = 7 ;
							id = size == 2 ? accessories.properties[index].small
							: size == 3 ? accessories.properties[index].medium
							: size == 4 ? accessories.properties[index].large
							: size == 5 ? accessories.properties[index].xlarge
							: accessories.properties[index].medium ;
						}
						else {
							index = 8 ;
							id = size == 1 ? accessories.properties[index].xsmall
							: size == 2 ? accessories.properties[index].small
							: size == 3 ? accessories.properties[index].medium
							: size == 4 ? accessories.properties[index].large
							: size == 5 ? accessories.properties[index].xlarge
							: accessories.properties[index].medium ;
						}
						return id ;
					}

					// for brackets or legs
					// brackets = 9
					// legs = 10
					getAccessoryID_other(itemType){
						return itemType == 9 ? accessories.properties[itemType].price
						: accessories.properties[accessoryCategory].price;
					}

				getTwinPrice(){
					return this.twin;
				}
				getTwinXLPrice(){
					return this.twinxl;
				}
				getFullPrice(){
					return this.full;
				}
				getQueenPrice(){
					return this.queen;
				}
				getKingPrice(){
					return this.king;
				}
				getCalKingPrice(){
					return this.cking;
				}
				getProductID(sizeCategory){
					if (sizeCategory == 1){
						if (this.bedType == 1){return Number('<?php echo $main_twn->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_twn->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_twn->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_twn->get_id(); ?>');}
					}
					else if (sizeCategory == 2){
						if (this.bedType == 1){return Number('<?php echo $main_txl->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_txl->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_txl->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_txl->get_id(); ?>');}
					}
					else if (sizeCategory == 3){
						if (this.bedType == 1){return Number('<?php echo $main_fll->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_fll->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_fll->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_fll->get_id(); ?>');}

					}
					else if (sizeCategory == 4){
						if (this.bedType == 1){return Number('<?php echo $main_qnn->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_qnn->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_qnn->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_qnn->get_id(); ?>');}

					}
					else if (sizeCategory == 5){
						if (this.bedType == 1){return Number('<?php echo $main_kng->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_kng->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_kng->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_kng->get_id(); ?>');}

					}
					else if (sizeCategory == 6){
						if (this.bedType == 1){return Number('<?php echo $main_ckg->get_id(); ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_ckg->get_id(); ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_ckg->get_id(); ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_ckg->get_id(); ?>');}
					}
				}
				getCouponCode(sizeCategory){
					if (sizeCategory == 1){
						if (this.bedType == 1){return '<?php echo $main_coupon1; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon1; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon1; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon1; ?>';}
					}
					else if (sizeCategory == 2){
						if (this.bedType == 1){return '<?php echo $main_coupon2; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon2; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon2; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon2; ?>';}
					}
					else if (sizeCategory == 3){
						if (this.bedType == 1){return '<?php echo $main_coupon3; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon3; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon3; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon3; ?>';}
					}
					else if (sizeCategory == 4){
						if (this.bedType == 1){return '<?php echo $main_coupon4; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon4; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon4; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon4; ?>';}
					}
					else if (sizeCategory == 5){
						if (this.bedType == 1){return '<?php echo $main_coupon5; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon5; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon5; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon5; ?>';}
					}
					else if (sizeCategory == 6){
						if (this.bedType == 1){return '<?php echo $main_coupon6; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon6; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon6; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon6; ?>';}
					}
					//split king size (2 Twin XLs)
					else if (sizeCategory == 7){
						if (this.bedType == 1){return '<?php echo $main_coupon7; ?>';}
						else if (this.bedType == 2){return '<?php echo $luxe_coupon7; ?>';}
						else if (this.bedType == 3){return '<?php echo $flex_coupon7; ?>';}
						else if (this.bedType == 4){return '<?php echo $mtrx_coupon7; ?>';}
					}
				}
				getCouponDiscount(sizeCategory){
					if (sizeCategory == 1){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value1; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value1; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value1; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value1; ?>');}
					}
					else if (sizeCategory == 2){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value2; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value2; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value2; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value2; ?>');}
					}
					else if (sizeCategory == 3){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value3; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value3; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value3; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value3; ?>');}
					}
					else if (sizeCategory == 4){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value4; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value4; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value4; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value4; ?>');}
					}
					else if (sizeCategory == 5){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value5; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value5; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value5; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value5; ?>');}
					}
					else if (sizeCategory == 6){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_value6; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_value6; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_value6; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_value6; ?>');}
					}
					//split king size (2 Twin XLs)
					else if (sizeCategory == 7){
						if (this.bedType == 1){return 2*Number('<?php echo $main_coupon_value2; ?>');}
						else if (this.bedType == 2){return 2*Number('<?php echo $luxe_coupon_value2; ?>');}
						else if (this.bedType == 3){return 2*Number('<?php echo $flex_coupon_value2; ?>');}
						else if (this.bedType == 4){return 2*Number('<?php echo $mtrx_coupon_value2; ?>');}
					}
				}
				//these are unused but leave them for now, its good to have just in case we flesh out this functionality some more in the future
				getCouponFreeItemAmount(sizeCategory){
					if (sizeCategory == 1){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_1; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_1; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_1; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_1; ?>');}
					}
					else if (sizeCategory == 2){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_2; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_2; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_2; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_2; ?>');}
					}
					else if (sizeCategory == 3){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_3; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_3; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_3; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_3; ?>');}
					}
					else if (sizeCategory == 4){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_4; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_4; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_4; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_4; ?>');}
					}
					else if (sizeCategory == 5){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_5; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_5; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_5; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_5; ?>');}
					}
					else if (sizeCategory == 6){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_6; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_6; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_6; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_6; ?>');}
					}
					//split king size (2 Twin XLs)
					else if (sizeCategory == 7){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_7; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_7; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_7; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_7; ?>');}
					}
				}
				getCouponFreeItemAmountValue(sizeCategory){
					if (sizeCategory == 1){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value1; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value1; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value1; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value1; ?>');}
					}
					else if (sizeCategory == 2){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value2; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value2; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value2; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value2; ?>');}
					}
					else if (sizeCategory == 3){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value3; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value3; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value3; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value3; ?>');}
					}
					else if (sizeCategory == 4){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value4; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value4; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value4; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value4; ?>');}
					}
					else if (sizeCategory == 5){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value5; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value5; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value5; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value5; ?>');}
					}
					else if (sizeCategory == 6){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value6; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value6; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value6; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value6; ?>');}
					}
					//split king size (2 Twin XLs)
					else if (sizeCategory == 7){
						if (this.bedType == 1){return Number('<?php echo $main_coupon_free_item_amount_value7; ?>');}
						else if (this.bedType == 2){return Number('<?php echo $luxe_coupon_free_item_amount_value7; ?>');}
						else if (this.bedType == 3){return Number('<?php echo $flex_coupon_free_item_amount_value7; ?>');}
						else if (this.bedType == 4){return Number('<?php echo $mtrx_coupon_free_item_amount_value7; ?>');}
					}
				}
				getNSize(sizeCategory){
					return sizeCategory == 1 ? "Twin"
			         : sizeCategory == 2 ? "Twin XL"
					 : sizeCategory == 3 ? "Full"
					 : sizeCategory == 4 ? "Queen"
					 : sizeCategory == 5 ? "King"
			         : sizeCategory == 6 ? "Cal King"
					 : sizeCategory == 7 ? "Split King"
			         : "Queen" ;
				}
			}
</script>


<!-- EVERYTHING UNDERNEATH HERE DEFINES THE PAGE CONTENT, AND FOOTER -->


<?php
	//if the current page is a /mattress/ page, include these necessary scripts
	//EXCEPT FOR /mattress/ itself
	$actual_link = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http") . "://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";
	if( strstr($actual_link, '/mattress/the-ghostbed') || strstr($actual_link, '/mattress/ghostbed-luxe') || strstr($actual_link, '/mattress/ghostbed-flex')
	  || strstr($actual_link, '/mattress/queen') || strstr($actual_link, '/mattress/twin') || strstr($actual_link, '/mattress/twin-xl')
	  || strstr($actual_link, '/mattress/full') || strstr($actual_link, '/mattress/ghostbed-3d-matrix') || strstr($actual_link, '/mattress/king') || strstr($actual_link, '/mattress/california-king')
		|| strstr($actual_link, '/mattress/split-king/'))
	{

		if($sale_is_percent == TRUE){
			echo '<script type="text/javascript" src="/dist/js/ghostbed-product-page-test.js?v=2"></script>' ;
		}
		else {
			echo '<script type="text/javascript" src="/dist/js/ghostbed-product-page.js?v=16"></script>' ;
		}
	}
?>
	<div class="row">
		<div class="nv-single-page-wrap col">
			<?php
			do_action( 'neve_page_header', 'single-page' );
			do_action( 'neve_before_content', 'single-page' );
			if ( have_posts() ) {
				while ( have_posts() ) {
					the_post();
					get_template_part( 'template-parts/content', 'page' );
				}
			} else {
				get_template_part( 'template-parts/content', 'none' );
			}
			do_action( 'neve_after_content', 'single-page' );
			?>
		</div>
	</div>
</div>


<?php get_footer(); ?>
