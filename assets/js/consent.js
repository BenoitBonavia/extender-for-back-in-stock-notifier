/**
 * Joint la case de consentement à la demande d'inscription.
 *
 * Le script de l'extension hôte n'envoie qu'une liste fixe de champs : sans cet
 * ajout, la case cochée n'arrive jamais au serveur et rien n'est enregistré.
 */
( function ( $ ) {
	'use strict';

	$.ajaxPrefilter( function ( options ) {
		if ( 'string' !== typeof options.data || -1 === options.data.indexOf( 'action=cwginstock_product_subscribe' ) ) {
			return;
		}

		if ( $( 'input[name="ebisn_marketing_consent"]:visible:checked' ).length ) {
			options.data += '&ebisn_marketing_consent=1';
		}
	} );
}( jQuery ) );
