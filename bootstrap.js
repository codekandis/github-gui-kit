'use strict';

/**
 * Represents the bootstrap script of the webextension.
 * @author Christian Ramelow <info@codekandis.net>
 */

(
	async () =>
	{
		const scriptUrl = browser.extension.getURL( 'application/application.js' );

		const script = document.createElement( 'script' );
		script.type  = "module";
		script.src   = scriptUrl;

		document.body.appendChild( script );

		const stylsheetUrl = browser.extension.getURL( 'styles/core.css' );

		const stylesheet = document.createElement( 'link' );
		stylesheet.rel  = "stylesheet";
		stylesheet.type  = "text/css";
		stylesheet.href  = stylsheetUrl;

		document.body.appendChild( stylesheet );
	}
)();
