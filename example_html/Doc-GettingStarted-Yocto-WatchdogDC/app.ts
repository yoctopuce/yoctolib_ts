/*********************************************************************
 *
 *  $Id: app.ts 32624 2018-10-10 13:23:29Z seb $
 *
 *  Yoctopuce TypeScript library example
 *
 *  You can find more information on our web site:
 *   EcmaScript API Reference:
 *      https://www.yoctopuce.com/EN/doc/reference/yoctolib-ecmascript-EN.html
 *
 *********************************************************************/

import { YAPI, YErrorMsg , YModule } from "../../dist/esm/yocto_api_html.js"
import { YWatchdog } from "../../dist/esm/yocto_watchdog.js"

function error(msg: string)
{
    document.body.innerHTML = "<h3>Error: "+msg+"</h3>";
}

async function startDemo()
{
    document.body.innerHTML = 'Trying to contact VirtualHub on local machine...';
    let errmsg : YErrorMsg = new YErrorMsg();
    if(await YAPI.RegisterHub('127.0.0.1', errmsg) != YAPI.SUCCESS) {
        error('Cannot contact VirtualHub on 127.0.0.1: '+errmsg.msg);
        return;
    }
    refresh();
}

async function refresh()
{
    let errmsg : YErrorMsg= new YErrorMsg();
    await YAPI.UpdateDeviceList(errmsg);
    let watchdog: YWatchdog = <YWatchdog>YWatchdog.FirstWatchdog();
   
    let html :string  = '<h1>Yocto-WatchdogDC demo</h1>';
    if (watchdog!=null) {
      let module : YModule = await watchdog.get_module();
      let serial : string  = await module.get_serialNumber()
      let product : string = await module.get_productName()
      let state: string = ((await watchdog.get_countdown()) / 1000 >> 0) + ' [s]';
      if(await watchdog.get_running() == YWatchdog.RUNNING_OFF) {
          state = "OFF";
      }
      html += '<table>';
      html += '<tr><td style="vertical-align:top">device :</td><td>'+serial +'('+product+')</td></tr>';
      html += '<tr><td style="vertical-align:top">Watchdog:</td><td>'+state+" / " +
        '<a href=\'javascript:sw("on");\' >enable</a> / ' +
        '<a href=\'javascript:sw("off");\'>disable</a> / ' +
        '<a href=\'javascript:sw("reset");\'>reset</a></td></tr>';
      html += '</table>';
      (window as any).sw = (state: string):void => {
        if(state == 'on') watchdog.set_running(YWatchdog.RUNNING_ON);
        if(state == 'off') watchdog.set_running(YWatchdog.RUNNING_OFF);
        if(state == 'reset') watchdog.resetWatchdog();
      };
    } else  html += '<p>No matching module found, check USB cable</p>';
    document.body.innerHTML = html;
    setTimeout(refresh, 500);
}

startDemo();
