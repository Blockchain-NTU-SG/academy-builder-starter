// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

/// @notice Local W7P3 practice fixture for a club noticeboard.
contract NoticeRegistry {
    error UpdatesDisabled();

    address public immutable editor;
    string public notice;

    constructor(address initialEditor, string memory openingNotice) {
        editor = initialEditor;
        notice = openingNotice;
    }

    /// @notice Update the notice. Editing is disabled until the access rule is implemented.
    function updateNotice(string calldata) external pure {
        revert UpdatesDisabled();
    }
}
