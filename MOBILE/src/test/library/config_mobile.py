
class AppConfig:

    MI_DISPOSITIVO_URPI_LOCAL = {
        'platformName': 'Android',
        'deviceName': 'MiDispositivo',
        'platformVersion': '11',
        'udid': 'emulator-5554',
        'appPackage': 'com.mibanco.adcurpi',
        'appActivity': 'com.mibanco.adcurpi.mvp.modules.splash.SplashActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    MI_DISPOSITIVO_TEST_LOCAL = {
        'platformName': 'Android',
        'deviceName': 'MiDispositivo',
        'platformVersion': '11',
        'udid': 'emulator-5554',
        'appPackage': 'appinventor.ai_aalexriverar.Tsoft_Test',
        'appActivity': 'appinventor.ai_aalexriverar.Tsoft_Test.Screen1',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    MI_DISPOSITIVO_TEST_LOCAL2 = {
        'platformName': 'Android',
        'deviceName': 'MiDispositivo',
        'platformVersion': '11',
        'udid': 'emulator-5554',
        'appPackage': 'appinventor.ai_aalexriverar.Tsoft_Test',
        'appActivity': 'appinventor.ai_aalexriverar.Tsoft_Test.Screen1',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    MI_DISPOSITIVO_URPI_KOBITON = {
        'platformName': 'Android',
        'deviceName':'Galaxy Note10+',
        'platformVersion': '10',
        'udid': 'RF8M822H8YV',
        'app': 'kobiton-store:611646',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true',
        'sessionName': 'Automation Mi Banco',
        'sessionDescription': '',
        'deviceOrientation': 'portrait',
        'captureScreenshots': True,
        'deviceGroup': 'KOBITON',
        'kobi:retainDurationInSeconds': 0,
        'kobiton_server_url': 'https://agalan.mauricio:279c5126-1701-4313-8cb1-1b6429ff4649@api.kobiton.com/wd/hub'
    }


    MI_DISPOSITIVO_MIBANCO_KOBITON = {
        'platformName': 'Android',
        'deviceName':'Galaxy S22',
        'platformVersion': '14',
        'udid': 'RFCW41FCNCL',
        'app': 'kobiton-store:636089',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true',
        'sessionName': 'Automation Mi Banco',
        'sessionDescription': '',
        'deviceOrientation': 'portrait',
        'captureScreenshots': True,
        'deviceGroup': 'KOBITON',
        'kobi:retainDurationInSeconds': 0,
        'kobiton_server_url': 'https://agalan.mauricio:279c5126-1701-4313-8cb1-1b6429ff4649@api.kobiton.com/wd/hub' #https://MiBancoAbraham:0357420e-50f2-4cb2-a2d0-5df7b99da79f@api.kobiton.com/wd/hub
    }

    MI_DISPOSITIVO_HUAWEI_LOCAL2 = {
        'platformName': 'Android',
        'deviceName': 'Huawei',
        'platformVersion': '10',
        'udid': 'UCY6R20716003472',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    MI_DISPOSITIVO_HUAWEI_LOCAL2_PROD = {
        'platformName': 'Android',
        'deviceName': 'Huawei',
        'platformVersion': '10',
        'udid': 'UCY6R20716003472',
        'appPackage': 'com.mibanco.bancamovil',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }
    

    NISH_DISPOSITIVO_ANDROID_LOCAL = {
        'platformName': 'Android',
        'deviceName': 'Samsung',
        'platformVersion': '14',
        'udid': 'R5CW3317G8N',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    OMAR_DISPOSITIVO_ANDROID_LOCAL = {
        'platformName': 'Android',
        'deviceName': 'Samsung',
        'platformVersion': '14',
        'udid': 'R5CX10K08CL',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    DALMA_LOCAL_NCD = {
        'platformName': 'Android',
        'deviceName': 'SAMSUNG S24 ULTRA',
        'platformVersion': '14',
        'udid': 'RFCX41QABVW',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    ABRAHAM_LOCAL_NCD = {
        'platformName': 'Android',
        'deviceName': 'SM-G9650',
        'platformVersion': '10',
        'udid': '424e3935374e3098',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }


    MI_DISPOSITIVO_HUAWEI_LOCAL3 = {
        'platformName': 'Android',
        'deviceName': 'Huawei',
        'platformVersion': '14',
        'udid': '7f7b679c',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    OMAR_LOCAL_SAMSUNG = {
        'platformName': 'Android',
        'deviceName': 'SAMSUNG S24 ULTRA',
        'platformVersion': '14',
        'udid': 'R5CX10K08CL',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    DRUNS_HUAWEI_NOVA_9SE = {
        'platformName': 'Android',
        'deviceName': 'Huawei Nova 9 SE',
        'platformVersion': '12',
        'udid': 'HWQYD22916401668',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    TSOFT_DISPOSITIVO_SAUL = {
        'platformName': 'Android',
        'deviceName': 'Redmi 13C',
        'platformVersion': '14',
        'udid': 'PJRSGYBQONQ46TGE',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true',
        'autoGrantPermissions': True,
        'adbExecTimeout': 90000
    }

    DRUNS_XIAMOI_NOTE_10S = {
        'platformName': 'Android',
        'deviceName': 'Redmi Note 10S',
        'platformVersion': '13',
        'udid': 'OF8TWOSOVGT4UOV8',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    ANGELICA_SAMSUNG_S9 = {
        'platformName': 'Android',
        'deviceName': 'Samsung Galaxy S9+',
        'platformVersion': '10',
        'udid': '3139574633313098',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }
 
    ANGELICA_SAMSUNG_GALAXYA10s = {
        'platformName': 'Android',
        'deviceName': 'Samsung Galaxy A10s',
        'platformVersion': '11',
        'udid': 'R9AR10XTR6J',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }

    JOSED_XIAOMI_NOTE_10 = {
        'platformName': 'Android',
        'deviceName': 'Redmi Note 10',
        'platformVersion': '12',
        'udid': '90137f33',
        'appPackage': 'com.mibanco.bancamovil.qa',
        'appActivity': 'com.mibanco.bancamovil.MainActivity',
        'automationName': 'UiAutomator2',
        'ensureWebviewsHavePages': 'true',
        'nativeWebScreenshot': 'true'
    }