import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val ksProps = Properties()
val ksPropsFile = rootProject.file("keystore.properties")
if (ksPropsFile.exists()) {
    ksProps.load(ksPropsFile.inputStream())
}

android {
    namespace = "com.younis.radio"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.younis.radio"
        minSdk = 24
        targetSdk = 34
        versionCode = 1400
        versionName = "14.0"
        multiDexEnabled = true
    }

    signingConfigs {
        create("release") {
            val sf = ksProps.getProperty("storeFile") ?: "younis-release.jks"
            storeFile = file(sf)
            storePassword = ksProps.getProperty("storePassword") ?: "YounisRadio2026!"
            keyAlias = ksProps.getProperty("keyAlias") ?: "younisradio"
            keyPassword = ksProps.getProperty("keyPassword") ?: "YounisRadio2026!"
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            signingConfig = signingConfigs.getByName("release")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
        debug {
            applicationIdSuffix = ".debug"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        buildConfig = true
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.media3:media3-exoplayer:1.4.1")
    implementation("androidx.media3:media3-exoplayer-hls:1.4.1")
    implementation("androidx.media3:media3-session:1.4.1")
    implementation("androidx.media3:media3-common:1.4.1")
}
