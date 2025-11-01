'use strict';

import { ApplicationPageDispatcher } from '../libraries/jotunheim/application-pages/application-page-dispatcher.js';
import { DebugMode } from '../libraries/jotunheim/debugging/debug-mode.js';
import { Jotunheim } from '../libraries/jotunheim/jotunheim.js';
import { RoutesConfiguration } from './configurations/routes-configuration.js';

/**
 * Represents the bootstrap script of the application.
 * @author Christian Ramelow <info@codekandis.net>
 */

new Jotunheim()
	.load();

DebugMode.enable();

new ApplicationPageDispatcher(
	new RoutesConfiguration()
)
	.dispatch();
