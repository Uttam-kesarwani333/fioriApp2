sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'com/demo/productpro/test/integration/FirstJourney',
		'com/demo/productpro/test/integration/pages/ProductsList',
		'com/demo/productpro/test/integration/pages/ProductsObjectPage',
		'com/demo/productpro/test/integration/pages/Order_DetailsObjectPage'
    ],
    function(JourneyRunner, opaJourney, ProductsList, ProductsObjectPage, Order_DetailsObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('com/demo/productpro') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheProductsList: ProductsList,
					onTheProductsObjectPage: ProductsObjectPage,
					onTheOrder_DetailsObjectPage: Order_DetailsObjectPage
                }
            },
            opaJourney.run
        );
    }
);