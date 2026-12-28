// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Test} from "forge-std/Test.sol";
import {NoticeRegistry} from "../src/NoticeRegistry.sol";

contract NoticeRegistryTest is Test {
    address internal editor = makeAddr("editor");
    address internal reader = makeAddr("reader");
    NoticeRegistry internal registry;

    function setUp() public {
        registry = new NoticeRegistry(editor, "Meet at 6");
    }

    function test_ReadersCanSeeTheOpeningNoticeAndEditor() public {
        vm.prank(reader);
        assertEq(registry.notice(), "Meet at 6");
        assertEq(registry.editor(), editor);
    }
}
