plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.younis.radio"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.younis.radio"
        minSdk = 24
        targetSdk = 34
        versionCode = 115
        versionName = "11.5"
    }

    signingConfigs {
        create("younisFixed") {
            storeFile = file("younis-radio.jks")
            storePassword = System.getenv("YOUNIS_STORE_PASSWORD") ?: "YounisRadio2026!"
            keyAlias = System.getenv("YOUNIS_KEY_ALIAS") ?: "younisradio"
            keyPassword = System.getenv("YOUNIS_KEY_PASSWORD") ?: "YounisRadio2026!"
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("younisFixed")
        }
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            signingConfig = signingConfigs.getByName("younisFixed")
        }
    }

    lint {
        checkReleaseBuilds = false
        abortOnError = false
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("androidx.media:media:1.7.0")
    implementation("androidx.media3:media3-exoplayer:1.4.1")
    implementation("androidx.media3:media3-exoplayer-hls:1.4.1")
    implementation("androidx.media3:media3-datasource:1.4.1")
    implementation("androidx.media3:media3-common:1.4.1")
}
