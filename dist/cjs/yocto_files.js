"use strict";
/*********************************************************************
 *
 *  $Id: yocto_files.ts version 2.1.17679 (build 77679) $
 *
 *  Implements the high-level API for FileRecord functions
 *
 *  - - - - - - - - - License information: - - - - - - - - -
 *
 *  Copyright (C) 2011 and beyond by Yoctopuce Sarl, Switzerland.
 *
 *  Yoctopuce Sarl (hereafter Licensor) grants to you a perpetual
 *  non-exclusive license to use, modify, copy and integrate this
 *  file into your software for the sole purpose of interfacing
 *  with Yoctopuce products.
 *
 *  You may reproduce and distribute copies of this file in
 *  source or object form, as long as the sole purpose of this
 *  code is to interface with Yoctopuce products. You must retain
 *  this notice in the distributed source file.
 *
 *  You should refer to Yoctopuce General Terms and Conditions
 *  for additional information regarding your rights and
 *  obligations.
 *
 *  THE SOFTWARE AND DOCUMENTATION ARE PROVIDED 'AS IS' WITHOUT
 *  WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING
 *  WITHOUT LIMITATION, ANY WARRANTY OF MERCHANTABILITY, FITNESS
 *  FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO
 *  EVENT SHALL LICENSOR BE LIABLE FOR ANY INCIDENTAL, SPECIAL,
 *  INDIRECT OR CONSEQUENTIAL DAMAGES, LOST PROFITS OR LOST DATA,
 *  COST OF PROCUREMENT OF SUBSTITUTE GOODS, TECHNOLOGY OR
 *  SERVICES, ANY CLAIMS BY THIRD PARTIES (INCLUDING BUT NOT
 *  LIMITED TO ANY DEFENSE THEREOF), ANY CLAIMS FOR INDEMNITY OR
 *  CONTRIBUTION, OR OTHER SIMILAR COSTS, WHETHER ASSERTED ON THE
 *  BASIS OF CONTRACT, TORT (INCLUDING NEGLIGENCE), BREACH OF
 *  WARRANTY, OR OTHERWISE.
 *
 *********************************************************************/
Object.defineProperty(exports, "__esModule", { value: true });
exports.YFiles = exports.YFileRecord = void 0;
const yocto_api_js_1 = require("./yocto_api.js");
//--- (generated code: YFileRecord class start)
/**
 * YFileRecord Class: Description of a file on the device filesystem, returned by files.get_list
 *
 * YFileRecord objects are used to describe a file that is stored on a Yoctopuce device.
 * These objects are used in particular in conjunction with the YFiles class.
 */
//--- (end of generated code: YFileRecord class start)
class YFileRecord {
    // API symbols as static members
    //--- (end of generated code: YFileRecord attributes declaration)
    constructor(str_json) {
        //--- (generated code: YFileRecord attributes declaration)
        this._name = '';
        this._size = 0;
        this._crc = 0;
        //--- (generated code: YFileRecord constructor)
        //--- (end of generated code: YFileRecord constructor)
        const loadval = JSON.parse(str_json);
        this._name = loadval.name;
        this._size = loadval.size;
        this._crc = loadval.crc;
    }
    //--- (generated code: YFileRecord implementation)
    /**
     * Returns the name of the file.
     *
     * @return a string with the name of the file.
     */
    get_name() {
        return this._name;
    }
    /**
     * Returns the size of the file in bytes.
     *
     * @return the size of the file.
     */
    get_size() {
        return this._size;
    }
    /**
     * Returns the 32-bit CRC of the file content.
     *
     * @return the 32-bit CRC of the file content.
     */
    get_crc() {
        return this._crc;
    }
}
exports.YFileRecord = YFileRecord;
//--- (generated code: YFiles class start)
/**
 * YFiles Class: filesystem control interface, available for instance in the Yocto-Color-V2, the
 * Yocto-SPI, the YoctoHub-Ethernet or the YoctoHub-GSM-4G
 *
 * The YFiles class is used to access the filesystem embedded on
 * some Yoctopuce devices. This filesystem makes it
 * possible for instance to design a custom web UI
 * (for networked devices) or to add fonts (on display devices).
 */
//--- (end of generated code: YFiles class start)
/** @extends {YFunction} **/
class YFiles extends yocto_api_js_1.YFunction {
    //--- (end of generated code: YFiles attributes declaration)
    constructor(yapi, func) {
        //--- (generated code: YFiles constructor)
        super(yapi, func);
        this._filesCount = YFiles.FILESCOUNT_INVALID;
        this._freeSpace = YFiles.FREESPACE_INVALID;
        this._valueCallbackFiles = null;
        this._ver = 0;
        // API symbols as object properties
        this.FILESCOUNT_INVALID = yocto_api_js_1.YAPI.INVALID_UINT;
        this.FREESPACE_INVALID = yocto_api_js_1.YAPI.INVALID_UINT;
        this._className = 'Files';
        //--- (end of generated code: YFiles constructor)
    }
    //--- (generated code: YFiles implementation)
    imm_parseAttr(name, val) {
        switch (name) {
            case 'filesCount':
                this._filesCount = val;
                return 1;
            case 'freeSpace':
                this._freeSpace = val;
                return 1;
        }
        return super.imm_parseAttr(name, val);
    }
    /**
     * Returns the number of files currently loaded in the filesystem.
     *
     * @return an integer corresponding to the number of files currently loaded in the filesystem
     *
     * On failure, throws an exception or returns YFiles.FILESCOUNT_INVALID.
     */
    async get_filesCount() {
        let res;
        if (this._cacheExpiration <= this._yapi.GetTickCount()) {
            if (await this.load(this._yapi.defaultCacheValidity) != this._yapi.SUCCESS) {
                return YFiles.FILESCOUNT_INVALID;
            }
        }
        res = this._filesCount;
        return res;
    }
    /**
     * Returns the free space for uploading new files to the filesystem, in bytes.
     *
     * @return an integer corresponding to the free space for uploading new files to the filesystem, in bytes
     *
     * On failure, throws an exception or returns YFiles.FREESPACE_INVALID.
     */
    async get_freeSpace() {
        let res;
        if (this._cacheExpiration <= this._yapi.GetTickCount()) {
            if (await this.load(this._yapi.defaultCacheValidity) != this._yapi.SUCCESS) {
                return YFiles.FREESPACE_INVALID;
            }
        }
        res = this._freeSpace;
        return res;
    }
    /**
     * Retrieves a filesystem for a given identifier.
     * The identifier can be specified using several formats:
     *
     * - FunctionLogicalName
     * - ModuleSerialNumber.FunctionIdentifier
     * - ModuleSerialNumber.FunctionLogicalName
     * - ModuleLogicalName.FunctionIdentifier
     * - ModuleLogicalName.FunctionLogicalName
     *
     *
     * This function does not require that the filesystem is online at the time
     * it is invoked. The returned object is nevertheless valid.
     * Use the method YFiles.isOnline() to test if the filesystem is
     * indeed online at a given time. In case of ambiguity when looking for
     * a filesystem by logical name, no error is notified: the first instance
     * found is returned. The search is performed first by hardware name,
     * then by logical name.
     *
     * If a call to this object's is_online() method returns FALSE although
     * you are certain that the matching device is plugged, make sure that you did
     * call registerHub() at application initialization time.
     *
     * @param func : a string that uniquely characterizes the filesystem, for instance
     *         YRGBLED2.files.
     *
     * @return a YFiles object allowing you to drive the filesystem.
     */
    static FindFiles(func) {
        let obj;
        obj = yocto_api_js_1.YFunction._FindFromCache('Files', func);
        if (obj == null) {
            obj = new YFiles(yocto_api_js_1.YAPI, func);
            yocto_api_js_1.YFunction._AddToCache('Files', func, obj);
        }
        return obj;
    }
    /**
     * Retrieves a filesystem for a given identifier in a YAPI context.
     * The identifier can be specified using several formats:
     *
     * - FunctionLogicalName
     * - ModuleSerialNumber.FunctionIdentifier
     * - ModuleSerialNumber.FunctionLogicalName
     * - ModuleLogicalName.FunctionIdentifier
     * - ModuleLogicalName.FunctionLogicalName
     *
     *
     * This function does not require that the filesystem is online at the time
     * it is invoked. The returned object is nevertheless valid.
     * Use the method YFiles.isOnline() to test if the filesystem is
     * indeed online at a given time. In case of ambiguity when looking for
     * a filesystem by logical name, no error is notified: the first instance
     * found is returned. The search is performed first by hardware name,
     * then by logical name.
     *
     * @param yctx : a YAPI context
     * @param func : a string that uniquely characterizes the filesystem, for instance
     *         YRGBLED2.files.
     *
     * @return a YFiles object allowing you to drive the filesystem.
     */
    static FindFilesInContext(yctx, func) {
        let obj;
        obj = yocto_api_js_1.YFunction._FindFromCacheInContext(yctx, 'Files', func);
        if (obj == null) {
            obj = new YFiles(yctx, func);
            yocto_api_js_1.YFunction._AddToCache('Files', func, obj);
        }
        return obj;
    }
    /**
     * Registers the callback function that is invoked on every change of advertised value.
     * The callback is then invoked only during the execution of ySleep or yHandleEvents.
     * This provides control over the time when the callback is triggered. For good responsiveness,
     * remember to call one of these two functions periodically. The callback is called once juste after beeing
     * registered, passing the current advertised value  of the function, provided that it is not an empty string.
     * To unregister a callback, pass a null pointer as argument.
     *
     * @param callback : the callback function to call, or a null pointer. The callback function should take two
     *         arguments: the function object of which the value has changed, and the character string describing
     *         the new advertised value.
     * @noreturn
     */
    async registerValueCallback(callback) {
        let val;
        if (callback != null) {
            await yocto_api_js_1.YFunction._UpdateValueCallbackList(this, true);
        }
        else {
            await yocto_api_js_1.YFunction._UpdateValueCallbackList(this, false);
        }
        this._valueCallbackFiles = callback;
        // Immediately invoke value callback with current value
        if (callback != null && await this.isOnline()) {
            val = this._advertisedValue;
            if (!(val == '')) {
                await this._invokeValueCallback(val);
            }
        }
        return 0;
    }
    async _invokeValueCallback(value) {
        if (this._valueCallbackFiles != null) {
            try {
                await this._valueCallbackFiles(this, value);
            }
            catch (e) {
                this._yapi.imm_log('Exception in valueCallback:', e);
            }
        }
        else {
            await super._invokeValueCallback(value);
        }
        return 0;
    }
    async sendCommand(command) {
        let url;
        url = 'files.json?a=' + command;
        return await this._download(url);
    }
    async _getVersion() {
        let json;
        if (this._ver > 0) {
            return this._ver;
        }
        //may throw an exception
        json = await this.sendCommand('info');
        if (json[0] != 123) {
            // ascii code for '{'
            this._ver = 30;
        }
        else {
            this._ver = yocto_api_js_1.YAPIContext.imm_atoi(this.imm_json_get_key(json, 'ver'));
        }
        return this._ver;
    }
    /**
     * Reinitialize the filesystem to its clean, unfragmented, empty state.
     * All files previously uploaded are permanently lost.
     *
     * @return YAPI.SUCCESS if the call succeeds.
     *
     * On failure, throws an exception or returns a negative error code.
     */
    async format_fs() {
        let json;
        let res;
        json = await this.sendCommand('format');
        res = this.imm_json_get_key(json, 'res');
        if (!(res == 'ok')) {
            return this._throw(this._yapi.IO_ERROR, 'format failed', this._yapi.IO_ERROR);
        }
        return this._yapi.SUCCESS;
    }
    /**
     * Returns a list of YFileRecord objects that describe files currently loaded
     * in the filesystem.
     *
     * @param pattern : an optional filter pattern, using star and question marks
     *         as wild cards. When an empty pattern is provided, all file records
     *         are returned.
     *
     * @return a list of YFileRecord objects, containing the file path
     *         and name, byte size and 32-bit CRC of the file content.
     *
     * On failure, throws an exception or returns an empty list.
     */
    async get_list(pattern) {
        let json;
        let filelist = [];
        let res = [];
        json = await this.sendCommand('dir&f=' + pattern);
        filelist = this.imm_json_get_array(json);
        res.length = 0;
        for (let ii_0 of filelist) {
            res.push(new YFileRecord(this._yapi.imm_bin2str(ii_0)));
        }
        return res;
    }
    /**
     * Tests if a file exists on the filesystem of the module.
     *
     * @param filename : the filename to test.
     *
     * @return true if the file exists, false otherwise.
     *
     * On failure, throws an exception.
     */
    async fileExist(filename) {
        let json;
        let filelist = [];
        if ((filename).length == 0) {
            return false;
        }
        json = await this.sendCommand('dir&f=' + filename);
        filelist = this.imm_json_get_array(json);
        if (filelist.length > 0) {
            return true;
        }
        return false;
    }
    /**
     * Downloads the requested file and returns a binary buffer with its content.
     *
     * @param pathname : path and name of the file to download
     *
     * @return a binary buffer with the file content
     *
     * On failure, throws an exception or returns an empty content.
     */
    async download(pathname) {
        let idx;
        let plen;
        let res;
        plen = (pathname).length;
        idx = 0;
        while ((idx < plen) && pathname.substr(idx, 1) == '/') {
            idx = idx + 1;
        }
        if ((idx < plen) && pathname.substr(idx, 1) == '.') {
            this._throw(this._yapi.INVALID_ARGUMENT, 'Remote file access forbidden');
            res = new Uint8Array(0);
            return res;
        }
        return await this._download(pathname);
    }
    /**
     * Uploads a file to the filesystem, to the specified full path name.
     * If a file already exists with the same path name, its content is overwritten.
     *
     * @param pathname : path and name of the new file to create
     * @param content : binary buffer with the content to set
     *
     * @return YAPI.SUCCESS if the call succeeds.
     *
     * On failure, throws an exception or returns a negative error code.
     */
    async upload(pathname, content) {
        return await this._upload(pathname, content);
    }
    /**
     * Deletes a file, given by its full path name, from the filesystem.
     * Because of filesystem fragmentation, deleting a file may not always
     * free up the whole space used by the file. However, rewriting a file
     * with the same path name will always reuse any space not freed previously.
     * If you need to ensure that no space is taken by previously deleted files,
     * you can use format_fs to fully reinitialize the filesystem.
     *
     * @param pathname : path and name of the file to remove.
     *
     * @return YAPI.SUCCESS if the call succeeds.
     *
     * On failure, throws an exception or returns a negative error code.
     */
    async remove(pathname) {
        let json;
        let res;
        json = await this.sendCommand('del&f=' + pathname);
        res = this.imm_json_get_key(json, 'res');
        if (!(res == 'ok')) {
            return this._throw(this._yapi.IO_ERROR, 'unable to remove file', this._yapi.IO_ERROR);
        }
        return this._yapi.SUCCESS;
    }
    /**
     * Returns the expected file CRC for a given content.
     * Note that the CRC value may vary depending on the version
     * of the filesystem used by the hub, so it is important to
     * use this method if a reference value needs to be computed.
     *
     * @param content : a buffer representing a file content
     *
     * @return the 32-bit CRC summarizing the file content, as it would
     *         be returned by the get_crc() method of
     *         YFileRecord objects returned by get_list().
     */
    async get_content_crc(content) {
        let fsver;
        let sz;
        let blkcnt;
        let meta;
        let blkidx;
        let blksz;
        let part;
        let res;
        sz = (content).length;
        fsver = await this._getVersion();
        if (fsver < 40) {
            res = this._yapi.imm_bincrc(content, 0, sz);
            res = ((res & 0x7fffffff) - 2 * ((res >> 1) & 0x40000000));
            return res;
        }
        blkcnt = (((sz + 255) / 256) >> 0);
        meta = new Uint8Array(4 * blkcnt);
        blkidx = 0;
        while (blkidx < blkcnt) {
            blksz = sz - blkidx * 256;
            if (blksz > 256) {
                blksz = 256;
            }
            part = (this._yapi.imm_bincrc(content, blkidx * 256, blksz) ^ 0xffffffff);
            meta.set([(part & 255)], 4 * blkidx);
            meta.set([((part >> 8) & 255)], 4 * blkidx + 1);
            meta.set([((part >> 16) & 255)], 4 * blkidx + 2);
            meta.set([((part >> 24) & 255)], 4 * blkidx + 3);
            blkidx = blkidx + 1;
        }
        res = (this._yapi.imm_bincrc(meta, 0, 4 * blkcnt) ^ 0xffffffff);
        res = ((res & 0x7fffffff) - 2 * ((res >> 1) & 0x40000000));
        return res;
    }
    /**
     * Returns true if the path given as argument meets the requirements
     * for use on a Yoctopuce device. This method checks for the
     * maximum file name length, total path length and forbidden
     * characters.
     *
     * @param path : a string representing a path
     *
     * @return a boolean
     */
    async isValidPath(path) {
        let parts = [];
        let pathLen;
        let i;
        let allowedChars;
        pathLen = (path).length;
        if (pathLen > 250) {
            return false;
        }
        parts = (path).split('/');
        for (let ii_0 of parts) {
            if ((ii_0).length > 31) {
                return false;
            }
        }
        allowedChars = 'abcdefghijklmnopqrstuvwxyz./ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789_-[]()@';
        i = 0;
        while (i < pathLen) {
            if ((allowedChars).indexOf(path.substr(i, 1)) < 0) {
                return false;
            }
            i = i + 1;
        }
        return true;
    }
    /**
     * Continues the enumeration of filesystems started using yFirstFiles().
     * Caution: You can't make any assumption about the returned filesystems order.
     * If you want to find a specific a filesystem, use Files.findFiles()
     * and a hardwareID or a logical name.
     *
     * @return a pointer to a YFiles object, corresponding to
     *         a filesystem currently online, or a null pointer
     *         if there are no more filesystems to enumerate.
     */
    nextFiles() {
        let resolve = this._yapi.imm_resolveFunction(this._className, this._func);
        if (resolve.errorType != yocto_api_js_1.YAPI.SUCCESS)
            return null;
        let next_hwid = this._yapi.imm_getNextHardwareId(this._className, resolve.result);
        if (next_hwid == null)
            return null;
        return YFiles.FindFilesInContext(this._yapi, next_hwid);
    }
    /**
     * Starts the enumeration of filesystems currently accessible.
     * Use the method YFiles.nextFiles() to iterate on
     * next filesystems.
     *
     * @return a pointer to a YFiles object, corresponding to
     *         the first filesystem currently online, or a null pointer
     *         if there are none.
     */
    static FirstFiles() {
        let next_hwid = yocto_api_js_1.YAPI.imm_getFirstHardwareId('Files');
        if (next_hwid == null)
            return null;
        return YFiles.FindFiles(next_hwid);
    }
    /**
     * Starts the enumeration of filesystems currently accessible.
     * Use the method YFiles.nextFiles() to iterate on
     * next filesystems.
     *
     * @param yctx : a YAPI context.
     *
     * @return a pointer to a YFiles object, corresponding to
     *         the first filesystem currently online, or a null pointer
     *         if there are none.
     */
    static FirstFilesInContext(yctx) {
        let next_hwid = yctx.imm_getFirstHardwareId('Files');
        if (next_hwid == null)
            return null;
        return YFiles.FindFilesInContext(yctx, next_hwid);
    }
}
exports.YFiles = YFiles;
// API symbols as static members
YFiles.FILESCOUNT_INVALID = yocto_api_js_1.YAPI.INVALID_UINT;
YFiles.FREESPACE_INVALID = yocto_api_js_1.YAPI.INVALID_UINT;
//# sourceMappingURL=yocto_files.js.map