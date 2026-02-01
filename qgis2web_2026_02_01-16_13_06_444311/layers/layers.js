var wms_layers = [];

var lyr_OrtofotomapaHighResolution_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/HighResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Ortofotomapa High Resolution',
                            popuplayertitle: 'Ortofotomapa High Resolution',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_OrtofotomapaHighResolution_0, 0]);
var format_Kiedykolwiekpynarzeka_1 = new ol.format.GeoJSON();
var features_Kiedykolwiekpynarzeka_1 = format_Kiedykolwiekpynarzeka_1.readFeatures(json_Kiedykolwiekpynarzeka_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kiedykolwiekpynarzeka_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kiedykolwiekpynarzeka_1.addFeatures(features_Kiedykolwiekpynarzeka_1);
var lyr_Kiedykolwiekpynarzeka_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kiedykolwiekpynarzeka_1, 
                style: style_Kiedykolwiekpynarzeka_1,
                popuplayertitle: 'Kiedykolwiek płynęła rzeka',
                interactive: true,
                title: '<img src="styles/legend/Kiedykolwiekpynarzeka_1.png" /> Kiedykolwiek płynęła rzeka'
            });
var format_Zawszepynarzeka_2 = new ol.format.GeoJSON();
var features_Zawszepynarzeka_2 = format_Zawszepynarzeka_2.readFeatures(json_Zawszepynarzeka_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zawszepynarzeka_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zawszepynarzeka_2.addFeatures(features_Zawszepynarzeka_2);
var lyr_Zawszepynarzeka_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zawszepynarzeka_2, 
                style: style_Zawszepynarzeka_2,
                popuplayertitle: 'Zawsze płynęła rzeka',
                interactive: true,
                title: '<img src="styles/legend/Zawszepynarzeka_2.png" /> Zawsze płynęła rzeka'
            });
var format_Procentowazmianaprzebiegurzekiwlatach19402000_3 = new ol.format.GeoJSON();
var features_Procentowazmianaprzebiegurzekiwlatach19402000_3 = format_Procentowazmianaprzebiegurzekiwlatach19402000_3.readFeatures(json_Procentowazmianaprzebiegurzekiwlatach19402000_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Procentowazmianaprzebiegurzekiwlatach19402000_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Procentowazmianaprzebiegurzekiwlatach19402000_3.addFeatures(features_Procentowazmianaprzebiegurzekiwlatach19402000_3);
var lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Procentowazmianaprzebiegurzekiwlatach19402000_3, 
                style: style_Procentowazmianaprzebiegurzekiwlatach19402000_3,
                popuplayertitle: 'Procentowa zmiana przebiegu rzeki w latach 1940-2000',
                interactive: true,
    title: 'Procentowa zmiana przebiegu rzeki w latach 1940-2000<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach19402000_3_0.png" /> -82 - -38<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach19402000_3_1.png" /> -38 - -10<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach19402000_3_2.png" /> -10 - 13<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach19402000_3_3.png" /> 13 - 44<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach19402000_3_4.png" /> 44 - 100<br />' });
var format_Procentowazmianaprzebiegurzekiwlatach20002024_4 = new ol.format.GeoJSON();
var features_Procentowazmianaprzebiegurzekiwlatach20002024_4 = format_Procentowazmianaprzebiegurzekiwlatach20002024_4.readFeatures(json_Procentowazmianaprzebiegurzekiwlatach20002024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Procentowazmianaprzebiegurzekiwlatach20002024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Procentowazmianaprzebiegurzekiwlatach20002024_4.addFeatures(features_Procentowazmianaprzebiegurzekiwlatach20002024_4);
var lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Procentowazmianaprzebiegurzekiwlatach20002024_4, 
                style: style_Procentowazmianaprzebiegurzekiwlatach20002024_4,
                popuplayertitle: 'Procentowa zmiana przebiegu rzeki w latach 2000-2024',
                interactive: true,
    title: 'Procentowa zmiana przebiegu rzeki w latach 2000-2024<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach20002024_4_0.png" /> -67 - -37<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach20002024_4_1.png" /> -37 - -19<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach20002024_4_2.png" /> -19 - -5<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach20002024_4_3.png" /> -5 - 10<br />\
    <img src="styles/legend/Procentowazmianaprzebiegurzekiwlatach20002024_4_4.png" /> 10 - 46<br />' });
var format_Vmap_5 = new ol.format.GeoJSON();
var features_Vmap_5 = format_Vmap_5.readFeatures(json_Vmap_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vmap_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vmap_5.addFeatures(features_Vmap_5);
var lyr_Vmap_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vmap_5, 
                style: style_Vmap_5,
                popuplayertitle: 'Vmap',
                interactive: true,
                title: '<img src="styles/legend/Vmap_5.png" /> Vmap'
            });
var format_Sentinel_6 = new ol.format.GeoJSON();
var features_Sentinel_6 = format_Sentinel_6.readFeatures(json_Sentinel_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sentinel_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sentinel_6.addFeatures(features_Sentinel_6);
var lyr_Sentinel_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sentinel_6, 
                style: style_Sentinel_6,
                popuplayertitle: 'Sentinel',
                interactive: true,
                title: '<img src="styles/legend/Sentinel_6.png" /> Sentinel'
            });
var format_Mapahistoryczna_7 = new ol.format.GeoJSON();
var features_Mapahistoryczna_7 = format_Mapahistoryczna_7.readFeatures(json_Mapahistoryczna_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapahistoryczna_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapahistoryczna_7.addFeatures(features_Mapahistoryczna_7);
var lyr_Mapahistoryczna_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapahistoryczna_7, 
                style: style_Mapahistoryczna_7,
                popuplayertitle: 'Mapa historyczna',
                interactive: true,
                title: '<img src="styles/legend/Mapahistoryczna_7.png" /> Mapa historyczna'
            });

lyr_OrtofotomapaHighResolution_0.setVisible(true);lyr_Kiedykolwiekpynarzeka_1.setVisible(true);lyr_Zawszepynarzeka_2.setVisible(true);lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3.setVisible(true);lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4.setVisible(true);lyr_Vmap_5.setVisible(true);lyr_Sentinel_6.setVisible(true);lyr_Mapahistoryczna_7.setVisible(true);
var layersList = [lyr_OrtofotomapaHighResolution_0,lyr_Kiedykolwiekpynarzeka_1,lyr_Zawszepynarzeka_2,lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3,lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4,lyr_Vmap_5,lyr_Sentinel_6,lyr_Mapahistoryczna_7];
lyr_Kiedykolwiekpynarzeka_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FID_Sentinel': 'FID_Sentinel', 'Id': 'Id', 'gridcode': 'gridcode', 'InPoly_FID': 'InPoly_FID', 'FID_historyczna': 'FID_historyczna', 'Id_1': 'Id', 'FID_Vmap': 'FID_Vmap', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Zawszepynarzeka_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FID_Sentinel': 'FID_Sentinel', 'Id': 'Id', 'gridcode': 'gridcode', 'InPoly_FID': 'InPoly_FID', 'FID_historyczna': 'FID_historyczna', 'Id_1': 'Id', 'FID_Vmap': 'FID_Vmap', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_12': 'ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'GRID_ID': 'GRID_ID', 'pow_proc_hist_A': 'pow_proc_hist_A', 'pow_proc_vamp_B': 'pow_proc_vamp_B', 'pow_proc_sent_C': 'pow_proc_sent_C', 'roznica_B_A': 'roznica_B_A', 'roznica_C_A': 'roznica_C_A', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'GRID_ID': 'GRID_ID', 'pow_proc_hist_A': 'pow_proc_hist_A', 'pow_proc_vamp_B': 'pow_proc_vamp_B', 'pow_proc_sent_C': 'pow_proc_sent_C', 'roznica_B_A': 'roznica_B_A', 'roznica_C_A': 'roznica_C_A', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Vmap_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'wsk': 'wsk', });
lyr_Sentinel_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'gridcode': 'gridcode', 'InPoly_FID': 'InPoly_FID', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'wsk': 'wsk', });
lyr_Mapahistoryczna_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', 'wsk': 'wsk', });
lyr_Kiedykolwiekpynarzeka_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'FID_Sentinel': 'Range', 'Id': 'Range', 'gridcode': 'Range', 'InPoly_FID': 'Range', 'FID_historyczna': 'Range', 'Id_1': 'Range', 'FID_Vmap': 'Range', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_12': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Zawszepynarzeka_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'FID_Sentinel': 'Range', 'Id': 'Range', 'gridcode': 'Range', 'InPoly_FID': 'Range', 'FID_historyczna': 'Range', 'Id_1': 'Range', 'FID_Vmap': 'Range', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_12': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'GRID_ID': 'TextEdit', 'pow_proc_hist_A': 'TextEdit', 'pow_proc_vamp_B': 'TextEdit', 'pow_proc_sent_C': 'TextEdit', 'roznica_B_A': 'TextEdit', 'roznica_C_A': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'GRID_ID': 'TextEdit', 'pow_proc_hist_A': 'TextEdit', 'pow_proc_vamp_B': 'TextEdit', 'pow_proc_sent_C': 'TextEdit', 'roznica_B_A': 'TextEdit', 'roznica_C_A': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Vmap_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'wsk': 'TextEdit', });
lyr_Sentinel_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'gridcode': 'Range', 'InPoly_FID': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'wsk': 'TextEdit', });
lyr_Mapahistoryczna_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', 'wsk': 'TextEdit', });
lyr_Kiedykolwiekpynarzeka_1.set('fieldLabels', {'OBJECTID': 'no label', 'FID_Sentinel': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'InPoly_FID': 'no label', 'FID_historyczna': 'no label', 'Id_1': 'no label', 'FID_Vmap': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_12': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Zawszepynarzeka_2.set('fieldLabels', {'OBJECTID': 'no label', 'FID_Sentinel': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'InPoly_FID': 'no label', 'FID_historyczna': 'no label', 'Id_1': 'no label', 'FID_Vmap': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_12': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Procentowazmianaprzebiegurzekiwlatach19402000_3.set('fieldLabels', {'OBJECTID': 'no label', 'GRID_ID': 'no label', 'pow_proc_hist_A': 'no label', 'pow_proc_vamp_B': 'no label', 'pow_proc_sent_C': 'no label', 'roznica_B_A': 'no label', 'roznica_C_A': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Procentowazmianaprzebiegurzekiwlatach20002024_4.set('fieldLabels', {'OBJECTID': 'no label', 'GRID_ID': 'no label', 'pow_proc_hist_A': 'no label', 'pow_proc_vamp_B': 'no label', 'pow_proc_sent_C': 'no label', 'roznica_B_A': 'no label', 'roznica_C_A': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Vmap_5.set('fieldLabels', {'OBJECTID': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'wsk': 'no label', });
lyr_Sentinel_6.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'gridcode': 'no label', 'InPoly_FID': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'wsk': 'no label', });
lyr_Mapahistoryczna_7.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', 'wsk': 'no label', });
lyr_Mapahistoryczna_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});