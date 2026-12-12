package com.younis.radio

import android.bluetooth.BluetoothDevice
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class CarBluetoothReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val prefs = context.getSharedPreferences("younis_car_prefs", Context.MODE_PRIVATE)
        val savedName = prefs.getString("car_bt_name", "") ?: ""
        if (savedName.isBlank()) return

        @Suppress("DEPRECATION")
        val dev = intent.getParcelableExtra<BluetoothDevice>(BluetoothDevice.EXTRA_DEVICE)
        val devName = try { dev?.name ?: "" } catch (_: SecurityException) { "" }
        if (devName.isNotBlank() && devName.equals(savedName, ignoreCase = true)) {
            val connected = intent.action == BluetoothDevice.ACTION_ACL_CONNECTED
            MainActivity.dispatchCarBluetoothEvent(connected, devName)
        }
    }
}
