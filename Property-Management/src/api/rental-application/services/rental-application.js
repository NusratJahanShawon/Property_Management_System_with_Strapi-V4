'use strict';

/**
 * rental-application service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::rental-application.rental-application');
